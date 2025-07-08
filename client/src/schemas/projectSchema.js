import { z } from 'zod/v4';

export const baseProjectSchema = z.object({
    _id: z.uuid("El UUID del proyecto debe ser valido")
        .default('')
        .optional(),
    name: z.string()
        .min(5, "El nombre del projecto debe ser al menos de 5 caracteres")
        .max(50, "El nombre del proyecto no debe tener mas de 50 caracteres")
        .default(''),
    decription: z.string()
        .min(10, "La descripcion del proyecto debe tener al menos 10 caracteres")
        .max(250, "La descripcion no debe ser mayoor a 250 caracteres")
        .default(''),
    image: z.base64url()
        .optional()
        .default(''),
    members: z.array(
        z.string().uuid("Uno de los usuarios no es valido")
            .refine((membArray) => {
                const arrayUnique = new Set(membArray)
                return arrayUnique.length == membArray.length
            }, {
                message: "No pueden repetirse los miembros"
            })
    ).optional()
        .default([])

});
export const fullProjectSchema = baseProjectSchema.extend({
    owner: z.string()
        .uuid("El UUID del creador del proyecto debe ser valido")
        .default('')
})

export const defaultProject = fullProjectSchema.parse({});
