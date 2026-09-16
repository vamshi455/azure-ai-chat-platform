import { useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { sendMessage } from "./api";
import type { ChatMessage } from "./types";

const WELCOME_MESSAGE: ChatMessage = {
  id: 0,
  role: "assistant",
  text: "Hi! I am a local mock assistant. Ask me a question.",
};

// COMPONENT: the whole chat screen.
export function App() {
  // STATE: everything the UI needs to remember between renders.
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false); // LOADING STATE
  const [error, setError] = useState<string | null>(null); // ERROR STATE

  const canSend = draft.trim() !== "" && !isLoading;

  // The core action. Async because it waits on the network.
  async function submitMessage() {
    const text = draft.trim();
    if (!canSend) return;

    const userMessage: ChatMessage = { id: Date.now(), role: "user", text };

    // 1. Show the user's message immediately (optimistic UI).
    setMessages((previous) => [...previous, userMessage]);
    setDraft("");
    setError(null);
    setIsLoading(true);

    try {
      // 2. Wait for the API.
      const reply = await sendMessage(text);

      // 3. Append the assistant reply.
      const assistantMessage: ChatMessage = { id: Date.now() + 1, role: "assistant", text: reply };
      setMessages((previous) => [...previous, assistantMessage]);
    } catch (caught) {
      // 4. Show a readable error instead of failing silently.
      const detail = caught instanceof Error ? caught.message : "Unknown error";
      setError(`Could not get a reply. ${detail}`);
    } finally {
      // 5. Always clear the loading state, success or failure.
      setIsLoading(false);
    }
  }

  // EVENT HANDLER: form submit (button click, or Enter inside a form).
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // Stop the browser from reloading the page.
    void submitMessage();
  }

  // EVENT HANDLER: keyboard. Enter sends, Shift+Enter inserts a newline.
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault(); // Prevent the newline that Enter would insert.
      void submitMessage();
    }
  }

  // RENDER: describe the UI for the current state.
  return (
    <main className="chat">
      <h1 className="chat__title">Basic Chat</h1>

      <section className="chat__messages" aria-label="Conversation" aria-live="polite">
        {messages.map((message) => (
          <article key={message.id} className={`message message--${message.role}`}>
            <span className="message__role">{message.role === "user" ? "You" : "Assistant"}</span>
            <p className="message__text">{message.text}</p>
          </article>
        ))}

        {isLoading && (
          <article className="message message--assistant message--pending">
            <span className="message__role">Assistant</span>
            <p className="message__text">Thinking…</p>
          </article>
        )}

        {error && (
          <p className="chat__error" role="alert">
            {error}
          </p>
        )}
      </section>

      <form className="chat__form" onSubmit={handleSubmit}>
        <label htmlFor="draft" className="chat__label">
          Your message
        </label>
        <textarea
          id="draft"
          className="chat__input"
          rows={3}
          placeholder="Type a message. Enter sends, Shift+Enter adds a new line."
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
        />
        <button type="submit" className="chat__send" disabled={!canSend}>
          {isLoading ? "Sending…" : "Send"}
        </button>
      </form>
    </main>
  );
}
