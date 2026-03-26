import { z } from "zod";

const materialTypes = ["WOOD", "METAL", "PLASTIC", "GLASS", "CARDBOARD", "BIODEGRADABLE"];

function requiredFile(message = "Image is required") {
  return z
    .any()
    .refine(
      (v) => v instanceof File || (typeof FileList !== "undefined" && v instanceof FileList && v.length > 0),
      { message },
    );
}

export const createManualListingSchema = z.object({
  image: requiredFile(),
  title: z.string().min(2),
  description: z.string().min(3),
  materialType: z.enum(materialTypes),
  quantity: z.coerce.number().positive(),
  unit: z.string().min(1),
  price: z.coerce.number().positive(),
  currency: z.string().min(1),
  state: z.literal("Lagos"),
  location: z.string().min(2),
  notes: z.string().optional().or(z.literal("")),
});

export const createAiListingSchema = z.object({
  image: requiredFile(),
  title: z.string().min(2),
  description: z.string().min(3),
  price: z.coerce.number().positive(),
  currency: z.literal("NGN"),
  state: z.literal("Lagos"),
  location: z.string().min(2),
  notes: z.string().optional().or(z.literal("")),
});

export const materialTypeSchema = z.enum(materialTypes);
