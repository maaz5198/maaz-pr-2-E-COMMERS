import { Router } from "express";
import productController from "../controllers/product.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/admin.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const productRouter = Router();

//create user
productRouter.post("/", protect, adminOnly, upload.single("image"), productController.create);

//get all user
productRouter.get("/", productController.getAllProduct);

//get one product
productRouter.get("/:id", productController.getProduct);

//update product
productRouter.patch("/:id", protect, adminOnly, upload.single("image"), productController.updateProduct);

//delete product
productRouter.delete("/:id", protect, adminOnly, productController.deleteProduct);

export default productRouter;
