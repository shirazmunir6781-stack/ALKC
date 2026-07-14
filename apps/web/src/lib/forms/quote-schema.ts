import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(30),
  service: z.string().trim().min(2).max(80),
  area: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(2000),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

