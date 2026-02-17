import { Request, Response } from 'express';
import { chunkText, extractTextFromPdf } from '../parsePdf';
import { connectDB, queryChunks, storeChunks } from '../chromaDb';
import { getEmbedding, responseGenerate } from '../embeddings';

export const uploadPDF = async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'PDF is required' });
  }
  if (req.file.mimetype !== 'application/pdf') {
    return res.status(400).json({ error: 'Only PDF files are allowed!' });
  }
  if (req.file.size >= 10 * 1024 * 1024) {
    return res.status(400).json({ error: 'File is too large (max 10MB)' });
  }
  try {
    // const pdf = `${req.file.originalname}`;
    // const filePath = path.join(__dirname, "notes", pdf);
    // console.log('filepath', req.file.path);
    const pdfText = await extractTextFromPdf(req.file.path);
    // console.log('text', pdfText);
    const chunks = chunkText(pdfText);
    // console.log('chunks', chunks);
    await storeChunks(chunks);

    return res.status(201).json({ success: true, message: 'Pdf uploaded successfully' });
    // Relative to current file
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const askQuestion = async (req: Request, res: Response) => {
  const question = req.query.question as string;

  if (!question) {
    return res.status(400).json({ success: false, message: 'query is required' });
  }

  try {
    const embedding = await getEmbedding(question);
    if (!embedding) {
      return res.status(404).json({ success: false, message: 'Embeddings not generated' });
    }
    const contextChunks = await queryChunks(embedding);
    const contextSearch = contextChunks.join('\n\n---\n\n');
    // console.log('contextchunks', contextChunks);
    // console.log('contextSearch', contextSearch);
    const response = await responseGenerate(contextSearch, question);
    return res.status(200).json({ success: true, data: response() });
  } catch (error: any) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

export const deleteCollectionData = async (req: Request, res: Response) => {
  try {
    const collection = await connectDB();
    const result = await collection.get();
    // console.log('✅ Collection fetched', result);
    // console.log('Results', result);
    if (result.ids.length > 0) {
      await collection.delete({ ids: result.ids });
    }
    const count = (await collection.count()) || 0;
    return res.status(200).json({ success: true, message: 'Ids are deleted', count });
  } catch (error: any) {
    console.error('❌ Error deleting collection:', error);
    return res.status(500).json({
      success: false,
      message: 'internal server error',
      error: error.message
    });
  }
};
