import { NextFunction, Request, Response } from "express";
import multer, { diskStorage } from "multer";

export const storage = diskStorage({
  destination: function (req, file, cb) {
    cb(null, "src/notes/");
  },
  filename: function (req, file, cb) {
    cb(null, `${file.originalname}`);
  },
});

// File filter to accept only PDFs
const fileFilter = (req: any, file: any, cb: any) => {
  // Check MIME type
  if (file.mimetype === "application/pdf") {
    cb(null, true); // Accept file
  } else {
    cb(new Error("Only PDF files are allowed!"), false); // Reject file
  }
};

export const upload = multer({
  storage: storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

// Error handling middleware

export const handleMulterError = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ error: "File is too large (max 10MB)" });
    }
  }
  if (err.message === "Only PDF files are allowed!") {
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: "Something went wrong" });
};
