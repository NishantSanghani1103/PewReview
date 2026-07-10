import z from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .email("Please enter a valid email address"),

    password: z
        .string()
        .trim()
        .min(8, "Password must be at least 8 characters")
        .max(128, "Password must not exceed 128 characters")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(
            /[!@#$%^&*(),.?":{}|<>_\-\\[\]/`~+=;']/,
            "Password must contain at least one special character"
        ),
})

export const roleSchema = z.object({
    roleName: z
        .string()
        .trim()
        .min(1, "Role name is required"),
    description: z
        .string()
        .trim()
        .min(1, "Description  is required")

})