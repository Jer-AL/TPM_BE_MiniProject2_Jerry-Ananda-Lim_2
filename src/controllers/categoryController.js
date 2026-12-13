import { prisma } from "../utils/prismaClient.js";
import AppError from "../utils/appError.js";
import { ok, created, noContent } from "../utils/response.js";

const getAllCategories = async (req, res) => {
    const categories = await prisma.category.findMany({
        orderBy: { name: "asc" },
        include: { _count: { select: { models: true } } },
    });
    return ok(res, categories, "Categories retrieved.");
};

const getCategoryById = async (req, res) => {
    const category = await prisma.category.findUnique({
        where: { id: Number(req.params.id) },
        include: {
            models: {
                select: { id: true, contributor: true, name: true, description: true },
                orderBy: { createdAt: "desc" },
            },
        },
    });
    if (!category) {
        throw new AppError("Category not found.", 404);
    }
    return ok(res, category, "Category retrieved.");
};

const createCategory = async (req, res) => {
    const category = await prisma.category.create({ data: req.body });
    return created(res, category, "Category created.");
};

const updateCategory = async (req, res) => {
    const id = Number(req.params.id);
    const existing = await prisma.category.findUnique({ where: { id } });
    if (!existing) {
        throw new AppError("Category not found.", 404);
    }

    const category = await prisma.category.update({
        where: { id },
        data: req.body,
    });
    return ok(res, category, "Category updated.");
};

const deleteCategory = async (req, res) => {
    const id = Number(req.params.id);
    const existing = await prisma.category.findUnique({
        where: { id },
        include: { _count: { select: { models: true } } },
    });
    if (!existing) {
        throw new AppError("Category not found.", 404);
    }
    if (existing._count.models > 0) {
        throw new AppError("Delete or move this category's model entries before removing it.", 409);
    }

    await prisma.category.delete({ where: { id } });
    return noContent(res);
};

export default {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
};
