import { z } from 'zod/v4';


export const SchemaType = {
    LOGIN: 'login',
    REGISTER: 'register',
    UPDATE: 'update',
    DELETE: 'delete'
};


export const baseUserSchema = z.object({
    email: z.string()
        .email('Email invalid'),
    password: z.string()
        .min(8, 'La contraseña debe tener al menos 8 caracteres')
});

export const registerSchema = baseUserSchema.extend({
    name: z.string()
        .min(2, "")
        .max(50, "El nombre no puede tener más de 50 caracteres"),
    confirmPassword: z.string()
        .min(8, "La contraseña debe tener al menos 8 caracteres"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
});

export const schemas = {
    [SchemaType.LOGIN]: baseUserSchema,
};
