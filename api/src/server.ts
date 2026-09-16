import express from "express";
import type { Request, Response } from "express";

// The shape of the JSON the frontend sends us.
type ChatRequestBody = {
  message?: unknown;
};

// The shape of the JSON we send back.
type ChatResponseBody = {
  reply: string;
};

const app = express();

// Middleware: parse incoming JSON bodies so req.body is an object.
app.use(express.json());

// ENDPOINT: POST /api/chat
app.post(
  "/api/chat",
  (req: Request<unknown, ChatResponseBody | { error: string }, ChatRequestBody>, res: Response) => {
    const { message } = req.body;

    // Validate input. Never trust what the client sends.
    if (typeof message !== "string" || message.trim() === "") {
      res.status(400).json({ error: "Body must be { \"message\": string } with non-empty text." });
      return;
    }

    // Simulate a slow AI so you can actually see the "Thinking..." state.
    setTimeout(() => {
      res.json({ reply: `This is a mock response to: ${message}` });
    }, 800);
  }
);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Mock chat API listening on http://localhost:${PORT}`);
});
