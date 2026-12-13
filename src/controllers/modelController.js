import { prisma } from "../utils/prismaClient.js";
import AppError from "../utils/appError.js";
import { ok, created, noContent } from "../utils/response.js";

const includeCategory = {
    category: { select: { id: true, name: true } },
};

const getAllModels = async (req, res) => {
    const { categoryId, search } = req.query;
    const where = {};

    if (categoryId !== undefined) {
        const parsedCategoryId = Number(categoryId);
        if (!Number.isInteger(parsedCategoryId) || parsedCategoryId < 1) {
            throw new AppError("categoryId must be a positive integer.", 400);
        }
        where.categoryId = parsedCategoryId;
    }

    if (search !== undefined) {
        if (typeof search !== "string") {
            throw new AppError("search must be a string.", 400);
        }
        const term = search.trim();
        if (term) {
            where.OR = [
                { name: { contains: term } },
                { contributor: { contains: term } },
                { description: { contains: term } },
            ];
        }
    }

    const models = await prisma.modelEntry.findMany({
        where,
        include: includeCategory,
        orderBy: { createdAt: "desc" },
    });
    return ok(res, models, "Models retrieved.");
};

const getModelById = async (req, res) => {
    const model = await prisma.modelEntry.findUnique({
        where: { id: Number(req.params.id) },
        include: includeCategory,
    });
    if (!model) {
        throw new AppError("Model entry not found.", 404);
    }
    return ok(res, model, "Model retrieved.");
};

const createModel = async (req, res) => {
    const model = await prisma.modelEntry.create({
        data: req.body,
        include: includeCategory,
    });
    return created(res, model, "Model added to the catalog.");
};

const updateModel = async (req, res) => {
    const id = Number(req.params.id);
    const existing = await prisma.modelEntry.findUnique({ where: { id } });
    if (!existing) {
        throw new AppError("Model entry not found.", 404);
    }

    const model = await prisma.modelEntry.update({
        where: { id },
        data: req.body,
        include: includeCategory,
    });
    return ok(res, model, "Model updated.");
};

const deleteModel = async (req, res) => {
    const id = Number(req.params.id);
    const existing = await prisma.modelEntry.findUnique({ where: { id } });
    if (!existing) {
        throw new AppError("Model entry not found.", 404);
    }

    await prisma.modelEntry.delete({ where: { id } });
    return noContent(res);
};

export default { getAllModels, getModelById, createModel, updateModel, deleteModel };
