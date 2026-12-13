import { fail } from "../utils/response.js";

export const formatValidationErrors = (error) =>
    error.issues.map((issue) => ({
        field: issue.path.join(".") || "body",
        message: issue.message,
    }));

export const validateId = (req, res, next) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        return fail(res, 400, "ID must be a positive integer.");
    }
    next();
};

export const validateBody = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body ?? {});
    if (!result.success) {
        return fail(res, 400, "Request validation failed.", formatValidationErrors(result.error));
    }
    req.body = result.data;
    next();
};

export const asyncHandler = (handler) => (req, res, next) =>
    Promise.resolve(handler(req, res, next)).catch(next);
