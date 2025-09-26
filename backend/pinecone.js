require("dotenv").config();
const { Pinecone } = require("@pinecone-database/pinecone");

const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

// Make sure this matches your Pinecone dashboard index name
let index;
try {
  index = pc.index("product-platform");
} catch (error) {
  console.warn("⚠️ Pinecone index 'product-platform' not accessible:", error.message);
}

// 🔹 Test Pinecone connection
async function testPineconeConnection() {
  try {
    console.log("🔍 Testing Pinecone connection...");
    
    // List indexes to test connection
    const indexes = await pc.listIndexes();
    console.log("✅ Pinecone connected successfully!");
    console.log("📋 Available indexes:", indexes.indexes?.map(idx => idx.name) || []);
    
    return {
      connected: true,
      indexes: indexes.indexes?.map(idx => ({
        name: idx.name,
        dimension: idx.dimension,
        metric: idx.metric,
        status: idx.status
      })) || []
    };
  } catch (error) {
    console.error("❌ Pinecone connection failed:", error.message);
    return {
      connected: false,
      error: error.message
    };
  }
}

// 🔹 Store a Reddit post in Pinecone (without OpenAI embeddings for now)
async function upsertPost(post) {
  if (!index) {
    throw new Error("Pinecone index not available");
  }
  
  // For now, we'll create a simple text-based vector
  // In the future, you can add OpenAI embeddings here
  console.log("⚠️ Note: Using placeholder vectors. Add OpenAI API key for real embeddings.");
  
  const placeholderVector = new Array(1536).fill(0).map(() => Math.random());

  await index.upsert([
    {
      id: post.id,
      values: placeholderVector,
      metadata: {
        title: post.title,
        content: post.content,
        author: post.author,
        subreddit: post.subreddit,
        score: post.score,
        created_utc: post.created_utc
      },
    },
  ]);

  console.log(`✅ Upserted post ${post.id} into Pinecone`);
}

// 🔹 Search posts (basic version without embeddings)
async function searchPosts(query) {
  if (!index) {
    throw new Error("Pinecone index not available");
  }
  
  console.log("⚠️ Note: Using placeholder search. Add OpenAI API key for semantic search.");
  
  // Placeholder search - in real implementation, you'd embed the query
  const queryVector = new Array(1536).fill(0).map(() => Math.random());

  const results = await index.query({
    vector: queryVector,
    topK: 5,
    includeMetadata: true,
  });

  return results.matches;
}

module.exports = { testPineconeConnection, upsertPost, searchPosts };
