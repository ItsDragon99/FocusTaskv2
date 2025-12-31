import { z } from 'zod/v4';
import { HEX_COLOR_REGEX, OBJECT_UUID_MDB_REGEX } from "@/utils/regexUtils"

export const baseUserSchema = z.object({
    email: z.string()
        .email('validation.email').default(''),
    password: z.string()
        .min(8, 'validation.passwordMin').default('')
});

export const registerUserSchema = baseUserSchema.extend({
    name: z.string()
        .min(2, "validation.nameMin")
        .max(50, "validation.nameMax").default(''),
    confirmPassword: z.string()
        .min(8, "validation.passwordMin").default(''),
}).refine((data) => data.password === data.confirmPassword, {
    message: "validation.passwordMatch",
    path: ["confirmPassword"],
});

export const fullUserSchema = registerUserSchema.omit({ confirmPassword: true, password: true }).extend({
    id: z.string()
        .length(24, "validation.objectId")
        .regex(OBJECT_UUID_MDB_REGEX, "validation.objectId")
        .optional()
        .default(''),
    biography: z.string()
        .max(500, "validation.biographyMax")
        .optional()
        .default(''),
    background: z.string()
        .regex(HEX_COLOR_REGEX, "validation.color")
        .optional()
        .default('#ffffff'),
    nickname: z.string()
        .min(5, "validation.nicknameMin")
        .max(30, "validation.nicknameMax")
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
            message: 'validation.image',
        }),

});



export const defaultUser = fullUserSchema.parse({});
