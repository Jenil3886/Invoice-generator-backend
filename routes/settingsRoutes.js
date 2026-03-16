import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { getSettings, updateSettings } from "../controllers/settingsController.js";

const router = Router();

const settingsSchema = z.object({
  businessName: z.string().optional(),
  gstin: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  state: z.string().optional(),
  logo: z.string().optional()
});

router.use(requireAuth);
router.get("/", getSettings);
router.put("/", validate(settingsSchema), updateSettings);

export default router;
