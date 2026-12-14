import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "name").max(80, "name"),
  email: z.email("email").max(120, "email"),
  subject: z.string().trim().min(1, "subject").max(120, "subject"),
  message: z.string().trim().min(10, "message").max(4000, "message"),
});

export type ContactField = keyof z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; fields: ContactField[] }
  | { status: "rateLimited" }
  | { status: "error" };
