import z from "zod";

export const schema = z.object({
  money: z.number(),
  duration: z.number(),
});
