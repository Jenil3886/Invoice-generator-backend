import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { listInvoices, createInvoice, deleteInvoice, getInvoice } from "../controllers/invoiceController.js";

const router = Router();

const itemSchema = z.object({
  name: z.string().optional(),
  hsn: z.string().optional(),
  qty: z.number().nonnegative().optional(),
  price: z.number().nonnegative().optional()
});

const invoiceSchema = z.object({
  invoiceNumber: z.string().min(1),
  invoiceDate: z.string().min(1),
  paymentMethod: z.string().optional(),
  seller: z.object({
    businessName: z.string().optional(),
    gstin: z.string().optional(),
    address: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    state: z.string().optional(),
    logo: z.string().optional()
  }),
  buyer: z.object({
    buyerName: z.string().optional(),
    businessName: z.string().optional(),
    gstin: z.string().optional(),
    address: z.string().optional(),
    placeOfSupply: z.string().optional()
  }),
  items: z.array(itemSchema).optional()
});

router.use(requireAuth);
router.get("/", listInvoices);
router.post("/", validate(invoiceSchema), createInvoice);
router.get("/:id", getInvoice);
router.delete("/:id", deleteInvoice);

export default router;
