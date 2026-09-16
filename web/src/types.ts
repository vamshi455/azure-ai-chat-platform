export type Role = "user" | "assistant";

export type ChatMessage = {
  id: number;
  role: Role;
  text: string;
};
