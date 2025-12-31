import { z } from 'zod/v4';
import { OBJECT_UUID_MDB_REGEX } from '@/utils/regexUtils';

export const baseProjectSchema = z.object({
    _id: z.string()
        .length(24, "validation.objectId")
        .regex(OBJECT_UUID_MDB_REGEX, "validation.objectId")
        .optional(),
    name: z.string()
        .min(5, "validation.projectNameMin")
        .max(50, "validation.projectNameMax")
        .default(''),
    description: z.string()
        .min(10, "validation.projectDescriptionMin")
        .max(250, "validation.projectDescriptionMax")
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
            message: 'validation.image',
        })
    ,
    members: z
        .array(
            z.string()
                .length(24, "validation.objectId")
                .regex(OBJECT_UUID_MDB_REGEX, "validation.objectId")
        )
        .refine((arr) => {
            const unique = new Set(arr);
            return unique.size === arr.length;
        }, {
            message: "validation.uniqueMembers"
        })
        .optional()
});
export const fullProjectSchema = baseProjectSchema.extend({
    owner: z.string()
        .length(24, "validation.objectId")
        .regex(OBJECT_UUID_MDB_REGEX, "validation.objectId")
        .optional()
})

export const defaultProject = fullProjectSchema.parse({});
