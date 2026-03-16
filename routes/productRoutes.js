import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { listProducts, createProduct, deleteProduct } from "../controllers/productController.js";

const router = Router();

const productSchema = z.object({
  name: z.string().min(1),
  hsn: z.string().optional(),
  price: z.number().nonnegative().optional()
});

router.use(requireAuth);
router.get("/", listProducts);
router.post("/", validate(productSchema), createProduct);
router.delete("/:id", deleteProduct);

export default router;
