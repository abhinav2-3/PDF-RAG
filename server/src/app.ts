import express, { Express } from "express";
import { config } from "dotenv";
import cors from "cors";
import pdfRouter from "./router/pdfRouters";
config();

const app: Express = express();

app.use(express.json());
app.use(cors());

// Routers
app.use(pdfRouter);

app.get("/", async (req, res) => {
  return res.status(200).json({ success: true, message: "Server is running" });
});

const port = process.env.PORT;

app.listen(port, () =>
  console.log(`Server is running on http://localhost:${port}`)
);
