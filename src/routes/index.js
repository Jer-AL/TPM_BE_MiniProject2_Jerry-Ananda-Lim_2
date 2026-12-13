import { Router } from "express";
import categoryRouter from "./categoryRoutes.js";
import modelRouter from "./modelRoutes.js";

const router = Router();

router.use("/categories", categoryRouter);
router.use("/models", modelRouter);

export default router;
