import { Router } from "express";
import { upload } from "../configs/multer";
import {
  askQuestion,
  deleteCollectionData,
  uploadPDF,
} from "../controllers/pdfController";

const router = Router();

router.post("/api/pdf/upload", upload.single("file"), uploadPDF);
router.get("/api/chat/ask", askQuestion);
router.delete("/api/chat/delete", deleteCollectionData);
// router.delete("/api/chat/delete", deleteCollectionData);

export default router;
