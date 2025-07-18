import { z } from 'zod/v4';
import { OBJECT_UUID_MDB_REGEX } from '@/utils/regexUtils';

export const baseProjectSchema = z.object({
    _id: z.string()
        .length(24, "El ID debe ser un ObjectId válido")
        .regex(OBJECT_UUID_MDB_REGEX, "El ID debe ser un ObjectId válido")
        .optional()
        .default(''),
    name: z.string()
        .min(5, "El nombre del projecto debe ser al menos de 5 caracteres")
        .max(50, "El nombre del proyecto no debe tener mas de 50 caracteres")
        .default(''),
    decription: z.string()
        .min(10, "La descripcion del proyecto debe tener al menos 10 caracteres")
        .max(250, "La descripcion no debe ser mayoor a 250 caracteres")
        .default(''),
    image: z.string()
        .optional()
        .default('')
        .refine(val => {
            if (!val) return true;
            if (val.startsWith('data:image/')) return true;
            if (/^https?:\/\//.test(val)) return true;
            return false;
        }, {
            message: 'La foto debe ser valida como url o imagen nueva',
        })
    ,
    members: z.array(
        z.string()
            .length(24, "El ID debe ser un ObjectId válido")
            .regex(OBJECT_UUID_MDB_REGEX, "El ID debe ser un ObjectId válido")
            .refine((membArray) => {
                const arrayUnique = new Set(membArray)
                return arrayUnique.length == membArray.length
            }, {
                message: "No pueden repetirse los miembros"
            }))
        .optional()
        .default([])
});
export const fullProjectSchema = baseProjectSchema.extend({
    owner: z.string()
        .length(24, "El ID debe ser un ObjectId válido")
        .regex(OBJECT_UUID_MDB_REGEX, "El ID debe ser un ObjectId válido")
        .optional()
        .default('')
})

export const defaultProject = fullProjectSchema.parse({});
