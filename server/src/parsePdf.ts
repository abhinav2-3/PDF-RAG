import fs from "fs";
import { PDFParse } from "pdf-parse";

export async function extractTextFromPdf(filePath: string): Promise<string> {
  try {
    console.log("filepath", filePath);
    const dataBuffer = fs.readFileSync(filePath);
    const uint8 = new Uint8Array(dataBuffer);
    const parser = new PDFParse(uint8);
    const result = await parser.getText();
    return result.text;
  } catch (error: any) {
    return error.message;
  }
}

export function chunkText(text: string): string[] {
  const chunkSize = 1000; // characters
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push(text.slice(i, i + chunkSize));
  }
  return chunks;
}
