import { z } from "zod";

export const createTransactionSchema = z.object({
  listingId: z.string().min(1, "Listing is required"),
  quantity: z.coerce.number().positive("Quantity is required"),
  notes: z.string().optional().or(z.literal("")),
});
