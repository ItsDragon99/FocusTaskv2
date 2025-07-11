import { z } from 'zod/v4';
import { HEX_COLOR_REGEX, OBJECT_UUID_MDB_REGEX } from "@/utils/regexUtils"

export const baseUserSchema = z.object({
    email: z.string()
        .email('El email debe ser un email valido').default(''),
    password: z.string()
        .min(8, 'La contraseña debe tener al menos 8 caracteres').default('')
});

export const registerUserSchema = baseUserSchema.extend({
    name: z.string()
        .min(2, "El nombre debe sea más grande")
        .max(50, "El nombre no puede tener más de 50 caracteres").default(''),
    confirmPassword: z.string()
        .min(8, "La contraseña debe tener al menos 8 caracteres").default(''),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
});

export const fullUserSchema = registerUserSchema.omit({ confirmPassword: true, password: true }).extend({
    id: z.string()
        .length(24, "El ID debe ser un ObjectId válido")
        .regex(OBJECT_UUID_MDB_REGEX, "El ID debe ser un ObjectId válido")
        .optional()
        .default(''),
    biography: z.string()
        .max(500, "La biografía no puede tener más de 500 caracteres")
        .optional()
        .default(''),
    background: z.string()
        .regex(HEX_COLOR_REGEX, "El color de fondo debe ser un color hexadecimal válido")
        .optional()
        .default('#ffffff'),
    nickname: z.string()
        .min(5, "El nickname debe ser al menos de 5 caracteres")
        .max(30, "El nickname no debe superar de 30 caracteres")
        .optional()
        .default(''),
    photo: z.string()
        .optional()
        .default('')
        .refine(val => {
            if (!val) return true;
            if (val.startsWith('data:image/')) return true;
            if (/^https?:\/\//.test(val)) return true;
            return false;
        }, {
            message: 'La foto debe ser valida como url o imagen nueva',
        }),

});



export const defaultUser = fullUserSchema.parse({});
