import { CloudClient, Collection } from 'chromadb';
import { getEmbedding } from './embeddings';

const client = new CloudClient({
  apiKey: process.env.CHROMA_API_KEY,
  tenant: process.env.CHROMA_TENANT,
  database: process.env.CHROMA_DATABASE
});

let collectionInstance: Collection | null = null;

export const connectDB = async (): Promise<Collection> => {
  try {
    // Check if already connected
    if (collectionInstance) {
      return collectionInstance;
    }

    // Test connection
    const heartbeat = await client.heartbeat();
    // console.log("✅ ChromaDB connected:", heartbeat);

    // Create or get collection with embedding function
    const collection = await client.getOrCreateCollection({
      name: 'pdf',
      metadata: { dimension: 768 }, // IMPORTANT
      embeddingFunction: null
    });

    console.log('✅ Collection ready');
    collectionInstance = collection;
    return collection;
  } catch (error) {
    console.error('❌ Failed to connect to ChromaDB:', error);
    throw error;
  }
};

export const storeChunks = async (chunks: string[]): Promise<void> => {
  try {
    // console.log(`📝 Manually storing ${chunks.length} chunks...`);

    // Create collection WITHOUT embedding function
    const collection = await connectDB();

    // Generate embeddings manually
    // console.log('🔄 Generating embeddings manually...');
    const embeddings = await Promise.all(chunks.map(getEmbedding));

    // console.log(`✅ Generated ${embeddings.length} embeddings`);
    // console.log(`📊 Embedding dimension: ${embeddings[0]?.length}`);

    // Validate
    if (embeddings.length !== chunks.length) {
      throw new Error(`Mismatch: ${embeddings.length} embeddings for ${chunks.length} chunks`);
    }

    // Validate all embeddings have same dimension
    const dimension = embeddings[0]?.length;
    const allSameDimension = embeddings.every(emb => emb.length === dimension);

    if (!allSameDimension) {
      throw new Error('Not all embeddings have the same dimension!');
    }

    // const ids = chunks.map(() => uuid());
    const ids = chunks.map((_, i) => `chunk-${new Date().getTime() * i}`);

    // Now add with manual embeddings
    await collection.add({
      ids: ids,
      documents: chunks,
      embeddings: embeddings, // Pass embeddings manually
      metadatas: chunks.map((_, i) => ({
        chunkIndex: i,
        timestamp: new Date().toISOString()
      }))
    });

    console.log(`✅ Successfully stored ${chunks.length} chunks with manual embeddings`);

    // Verify storage
    const count = await collection.count();
    console.log(`📊 Total chunks in collection: ${count}`);
  } catch (error: any) {
    console.error('❌ Error storing chunks manually:', error);
    console.error('Error details:', error.message);
    throw error;
  }
};

export const storeChunk2 = async (chunks: string[]) => {
  try {
    const collection = await connectDB();
    const ids = chunks.map((_, i) => `chunk-${i}`);
    // console.log("chunks", chunks);
    const embeddings = await Promise.all(chunks.map(getEmbedding));
    console.log('Embeddings', embeddings);
    console.log('typeof', typeof embeddings[0]);
    console.log('isArray', Array.isArray(embeddings[0]));
    console.log('length:', embeddings[0].length);
    console.log(typeof embeddings[0][0]);
    await collection.add({
      ids,
      embeddings: embeddings,
      documents: chunks
    });
    console.log('ids', ids);
    console.log(`✅ Stored ${chunks.length} chunks in ChromaDB`);
  } catch (error) {
    console.error('❌ Error storing chunks:', error);
    throw error;
  }
};

export const queryChunks = async (queryEmbeddings: number[], nResults = 5) => {
  try {
    const collection = await connectDB();
    const result = await collection.query({
      nResults,
      queryEmbeddings: [queryEmbeddings]
    });
    // const contextChunks = (await result).documents[0];
    // console.log(`✅ Stored ${chunks.length} chunks in ChromaDB`);
    return result.documents[0];
  } catch (error) {
    console.error('❌ Error querying chunks:', error);
    throw error;
  }
};

export const deleteCollection = async (): Promise<void> => {
  try {
    await client.deleteCollection({ name: 'pdfChunks' });
    collectionInstance = null;
    console.log('✅ Collection deleted');
  } catch (error) {
    console.error('❌ Error deleting collection:', error);
    throw error;
  }
};
export const deleteCollectionData = async (): Promise<void> => {
  try {
    const collection = await connectDB();
    // console.log(await client.listCollections());
    const result = await collection.get();
    // console.log('✅ Collection fetched', result);
    // const result2 = await collection.delete({ ids: result.ids });
    // console.log("✅ Collection deleted", result2);
    // const c = await client.deleteCollection({ name: "pdf" });
    // console.log("ccc", c);
  } catch (error) {
    console.error('❌ Error deleting collection:', error);
    throw error;
  }
};
deleteCollectionData();
