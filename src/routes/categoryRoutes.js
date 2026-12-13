import { Router } from "express";
import CategoryController from "../controllers/categoryController.js";
import { asyncHandler, validateBody, validateId } from "../middlewares/validator.js";
import { categorySchema } from "../validations/categoryValidation.js";

const categoryRouter = Router();

categoryRouter.get("/", asyncHandler(CategoryController.getAllCategories));
categoryRouter.get("/:id", validateId, asyncHandler(CategoryController.getCategoryById));
categoryRouter.post("/", validateBody(categorySchema), asyncHandler(CategoryController.createCategory));
categoryRouter.put("/:id", validateId, validateBody(categorySchema), asyncHandler(CategoryController.updateCategory));
categoryRouter.delete("/:id", validateId, asyncHandler(CategoryController.deleteCategory));

export default categoryRouter;
