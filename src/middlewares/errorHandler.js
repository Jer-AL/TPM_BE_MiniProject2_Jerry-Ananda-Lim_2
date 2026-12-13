import { Prisma } from "@prisma/client";
import AppError from "../utils/appError.js";
import { fail } from "../utils/response.js";

export const notFoundHandler = (req, res) =>
    fail(res, 404, `Route ${req.method} ${req.originalUrl} was not found.`);

export const errorHandler = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.parse.failed") {
        return fail(res, 400, "Request body must contain valid JSON.");
    }

    if (error instanceof AppError) {
        return fail(res, error.status, error.message);
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
            return fail(res, 409, "A record with that unique value already exists.");
        }
        if (error.code === "P2025") {
            return fail(res, 404, "The requested record was not found.");
        }
        if (error.code === "P2003") {
            return fail(res, 400, "The selected category does not exist.");
        }
    }

    console.error(error);
    return fail(res, 500, "An unexpected server error occurred.");
};
