import { Router } from "express";
import orderController from "../controllers/order.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const orderRouter = Router();

orderRouter.post("/", protect, orderController.placeOrder);
orderRouter.get("/", protect, orderController.myOrders);
orderRouter.get("/:id", protect, orderController.getOrder);

export default orderRouter;
