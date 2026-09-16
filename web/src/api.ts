// Everything that talks to the backend lives here.
// Components import this function and never touch fetch() directly.

type ChatResponse = {
  reply: string;
};

export async function sendMessage(message: string): Promise<string> {
  // Relative URL: the Vite proxy forwards /api/chat to http://localhost:3001.
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  // fetch() only rejects on network failure. HTTP errors (400, 500) resolve
  // normally, so we must check response.ok ourselves.
  if (!response.ok) {
    throw new Error(`Server responded with ${response.status} ${response.statusText}`);
  }

  const data = (await response.json()) as ChatResponse;

  if (typeof data.reply !== "string") {
    throw new Error("Server response was missing a 'reply' string.");
  }

  return data.reply;
}
