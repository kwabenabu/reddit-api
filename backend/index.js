const express = require("express");
const { fetchRedditPosts } = require("./reddit.js");
const { testPineconeConnection } = require("./pinecone.js");
require("dotenv").config();
const os = require("os");

const app = express();
app.use(express.json());

// Test endpoint
app.get("/", (req, res) => {
  res.json({ message: "Reddit scraper API is running!" });
});

// Health check and system info endpoint
app.get("/test", async (req, res) => {
  // Test Pinecone connection
  const pineconeStatus = await testPineconeConnection();
  
  const systemInfo = {
    status: "✅ Server is healthy",
    hostname: os.hostname(),
    platform: os.platform(),
    arch: os.arch(),
    nodeVersion: process.version,
    uptime: process.uptime(),
    memory: {
      total: Math.round(os.totalmem() / 1024 / 1024) + " MB",
      free: Math.round(os.freemem() / 1024 / 1024) + " MB",
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + " MB"
    },
    environment: {
      nodeEnv: process.env.NODE_ENV || "development",
      port: process.env.PORT || 4000,
      hasRedditCredentials: !!(process.env.REDDIT_CLIENT_ID && process.env.REDDIT_CLIENT_SECRET),
      hasPineconeKey: !!process.env.PINECONE_API_KEY
    },
    pinecone: pineconeStatus,
    timestamp: new Date().toISOString(),
    endpoints: [
      "GET / - Basic status",
      "GET /test - System information",
      "GET /reddit/:keyword - Search Reddit posts"
    ]
  };
  
  res.json(systemInfo);
});

// Reddit scraping endpoint
app.get("/reddit/:keyword", async (req, res) => {
  try {
    const { keyword } = req.params;
    console.log(`🔍 Searching for Reddit posts with keyword: ${keyword}`);
    
    const posts = await fetchRedditPosts(keyword);
    console.log(`✅ Found ${posts.length} posts`);
    
    res.json({
      keyword,
      count: posts.length,
      posts
    });
  } catch (error) {
    console.error("❌ Error fetching Reddit posts:", error.message);
    res.status(500).json({ 
      error: "Failed to fetch Reddit posts", 
      details: error.message 
    });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

