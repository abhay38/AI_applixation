import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import { fetchAIResponse } from "./aiService.js";
 // Debugging line to check if the API key is loaded
 console.log(("ai key exists:", !!process.env.AI_API_KEY));
const app = express();
app.use(cors());
app.use(express.json());
let isProcessing = false;

app.post("/api/ask-ai", async (req, res) => {
  if(isProcessing){
    return res.status(429).json({ error: "Too many requests" });
  }
  const { prompt } = req.body;

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({ error: "Prompt required" });
  }

  try {
    isProcessing = true;
    const response = await fetchAIResponse(prompt);
    res.json({ response });
  } catch (err) {
    console.error("Error fetching AI response:", err);
    res.status(500).json({ error: err.message  });
  }
  finally{
    isProcessing = false;
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
