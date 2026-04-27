import { z } from "zod";

const schema = z.object({
  firstName: z.string().min(1, "First Name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z
    .string()
    .nonempty("Phone number is required")
    .regex(/^\+?\d{5,15}$/, "Invalid phone number"),
  gender: z.enum(["male", "female"], {
    message: "Select gender",
  }),
});

export default schema;
