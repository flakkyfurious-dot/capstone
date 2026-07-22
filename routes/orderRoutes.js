import { Router } from "express";
import { createOrder, getMyOrders, getOrderById } from "../controllers/orderController.js";
import { requireAuth, attachUserIfPresent } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", attachUserIfPresent, createOrder);
router.get("/mine", requireAuth, getMyOrders);
router.get("/:id", getOrderById);

export default router;
