import { Router } from "express";
import cartController from "../controllers/cart.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const cartRouter = Router();

cartRouter.get("/", protect, cartController.getCart);
cartRouter.post("/", protect, cartController.addToCart);
cartRouter.patch("/:id", protect, cartController.updateQuantity);
cartRouter.delete("/:id", protect, cartController.removeFromCart);
cartRouter.delete("/", protect, cartController.clearCart);

export default cartRouter;
