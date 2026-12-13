import { z } from "zod";

const modelFields = {
    contributor: z.string().trim().min(1, "Contributor is required.").max(60),
    name: z.string().trim().min(1, "Model name is required.").max(80),
    description: z.string().trim().min(1, "Description is required.").max(500),
    categoryId: z.number().int().positive("Choose a valid category."),
};

export const modelSchema = z.object(modelFields);

export const modelPatchSchema = modelSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    { message: "Provide at least one field to update." },
);
