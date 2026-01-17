const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = 3000;

// Paste your Gemini API key here
const API_KEY = "AIzaSyBJucNwZ1cdYBonNSh_iG6U4nEMf4puKG0";

// Endpoint for frontend
app.post("/ask", async (req, res) => {
  const { prompt } = req.body;

  if(!prompt) return res.status(400).json({ error: "No prompt provided" });

  try {
    // Gemini API request
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta2/models/gemini-1.5-flash:generateText",
      {
        prompt: {
          text: prompt
        },
        temperature: 0.7,
        maxOutputTokens: 300
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_KEY}`
        }
      }
    );

    const answer = response.data?.candidates?.[0]?.output || "Sorry, no response";
    res.json({ answer });

  } catch (err) {
    console.error(err.response?.data || err);
    res.status(500).json({ answer: "Error generating AI response" });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
