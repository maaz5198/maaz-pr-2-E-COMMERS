import { Router } from "express";
import userRouter from "./user.route.js";
import productRouter from "./product.route.js";
import categoryRouter from "./category.route.js";
import cartRouter from "./cart.route.js";
import orderRouter from "./order.route.js";
import adminRouter from "./admin.route.js";

const router = Router();

router.use("/auth", userRouter);
router.use("/user", userRouter);
router.use("/users", userRouter);
router.use("/product", productRouter);
router.use("/products", productRouter);
router.use("/category", categoryRouter);
router.use("/categories", categoryRouter);
router.use("/cart", cartRouter);
router.use("/orders", orderRouter);
router.use("/admin", adminRouter);

export default router;
