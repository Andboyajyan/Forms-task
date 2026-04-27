import { z } from "zod";

export const schema = z.object({
  workPlace: z.string().min(1, "Work place is required"),
  address: z.string().min(1, "Address is required"),
});
