import express from "express";
import { fetchRedditPosts } from "./reddit.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// Test endpoint
app.get("/", (req, res) => {
  res.json({ message: "Reddit scraper API is running!" });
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

