import { Router } from "express";
import ModelController from "../controllers/modelController.js";
import { asyncHandler, validateBody, validateId } from "../middlewares/validator.js";
import { modelPatchSchema, modelSchema } from "../validations/modelValidation.js";

const modelRouter = Router();

modelRouter.get("/", asyncHandler(ModelController.getAllModels));
modelRouter.get("/:id", validateId, asyncHandler(ModelController.getModelById));
modelRouter.post("/", validateBody(modelSchema), asyncHandler(ModelController.createModel));
modelRouter.put("/:id", validateId, validateBody(modelSchema), asyncHandler(ModelController.updateModel));
modelRouter.patch("/:id", validateId, validateBody(modelPatchSchema), asyncHandler(ModelController.updateModel));
modelRouter.delete("/:id", validateId, asyncHandler(ModelController.deleteModel));

export default modelRouter;
