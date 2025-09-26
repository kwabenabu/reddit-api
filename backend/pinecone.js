require("dotenv").config();
const { Pinecone } = require("@pinecone-database/pinecone");

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

// Make sure index already exists in your Pinecone dashboard
const index = pc.index("product-platform");

// Upsert helper
async function upsertPost(post) {
  await index.upsert([
    {
      id: post.id,
      metadata: { text: `${post.title} ${post.content}` },
    },
  ]);
}

// Query Pinecone
async function searchPosts(query) {
  const results = await index.query({
    topK: 5,
    includeMetadata: true,
    query: { text: query }, // Pinecone integrated model embeds for you
  });

  return results.matches;
}

module.exports = { upsertPost, searchPosts };
