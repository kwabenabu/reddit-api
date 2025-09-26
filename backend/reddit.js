const fetch = require("node-fetch");
require("dotenv").config();

const CLIENT_ID = process.env.REDDIT_CLIENT_ID;
const CLIENT_SECRET = process.env.REDDIT_CLIENT_SECRET;
const USER_AGENT = process.env.REDDIT_USER_AGENT;

/**
 * Get OAuth token from Reddit
 */
async function getAccessToken() {
  console.log("🔑 Getting Reddit access token...");
  console.log("Client ID:", CLIENT_ID ? "✓ Set" : "❌ Missing");
  console.log("Client Secret:", CLIENT_SECRET ? "✓ Set" : "❌ Missing");
  console.log("User Agent:", USER_AGENT ? "✓ Set" : "❌ Missing");

  const creds = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");

  const res = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      "Authorization": `Basic ${creds}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": USER_AGENT,
    },
    body: "grant_type=client_credentials",
  });

  console.log("Reddit auth response status:", res.status, res.statusText);

  if (!res.ok) {
    const errorText = await res.text();
    console.log("Reddit auth error response:", errorText);
    throw new Error(
      `Failed to get Reddit access token: ${res.statusText} - ${errorText}`
    );
  }

  const data = await res.json();
  console.log("✅ Successfully got Reddit access token");
  return data.access_token;
}

/**
 * Fetch Reddit posts by keyword
 */
async function fetchRedditPosts(keyword) {
  const token = await getAccessToken();

  const url = `https://oauth.reddit.com/search?q=${encodeURIComponent(
    keyword
  )}&limit=10`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      "User-Agent": USER_AGENT,
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch Reddit posts: ${res.statusText}`);
  }

  const json = await res.json();

  const posts = json.data.children.map((c) => ({
    id: c.data.id,
    title: c.data.title,
    content: c.data.selftext,
    author: c.data.author,
    score: c.data.score,
    subreddit: c.data.subreddit,
    created_utc: c.data.created_utc,
  }));

  return posts;
}

module.exports = { fetchRedditPosts };
