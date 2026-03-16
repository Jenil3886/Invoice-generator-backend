import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { listCustomers, createCustomer, deleteCustomer } from "../controllers/customerController.js";

const router = Router();

const customerSchema = z.object({
  name: z.string().min(1),
  businessName: z.string().optional(),
  gstin: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional()
});

router.use(requireAuth);
router.get("/", listCustomers);
router.post("/", validate(customerSchema), createCustomer);
router.delete("/:id", deleteCustomer);

export default router;
