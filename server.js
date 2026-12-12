
import express from "express";
import OpenAI from "openai";

const app = express();

app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body?.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Please send a message."
      });
    }

    const safeMessages = messages.slice(-20).map(message => ({
      role: message.role === "assistant" ? "assistant" : "user",
      content: String(message.content || "").slice(0, 4000)
    }));

    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "You are YOUR AI, a friendly, helpful assistant. Be clear, useful, and honest.",
      input: safeMessages
    });

    res.json({
      reply: result.output_text || "I couldn't create a response. Please try again."
    });

  } catch (error) {
    console.error("AI error:", error.message);

    res.status(500).json({
      error: "YOUR AI couldn't answer just now. Please try again."
    });
  }
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("YOUR AI is running!");
});
