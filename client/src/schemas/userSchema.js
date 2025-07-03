import { z } from 'zod/v4';


export const SchemaType = {
    LOGIN: 'login',
    REGISTER: 'register',
    UPDATE: 'update',
    DELETE: 'delete'
};


export const baseUserSchema = z.object({
    email: z.string()
        .email('El email debe ser un email valido').default(''),
    password: z.string()
        .min(8, 'La contraseña debe tener al menos 8 caracteres').default('')
});

export const registerSchema = baseUserSchema.extend({
    name: z.string()
        .min(2, "El nombre debe sea más grande")
        .max(50, "El nombre no puede tener más de 50 caracteres").default(''),
    confirmPassword: z.string()
        .min(8, "La contraseña debe tener al menos 8 caracteres").default(''),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
});


export const schemas = {
    [SchemaType.LOGIN]: baseUserSchema,
    [SchemaType.REGISTER]: registerSchema,
};
