import { Router } from "express";
import adminController from "../controllers/admin.controller.js";
import orderController from "../controllers/order.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/admin.middleware.js";

const adminRouter = Router();

adminRouter.post("/login", adminController.login);
adminRouter.get("/dashboard", protect, adminOnly, adminController.dashboard);
adminRouter.get("/orders", protect, adminOnly, orderController.allOrders);
adminRouter.patch("/orders/:id/status", protect, adminOnly, orderController.updateStatus);

export default adminRouter;
