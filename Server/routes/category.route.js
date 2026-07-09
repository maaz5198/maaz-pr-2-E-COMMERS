import { Router } from "express";
import categoryController from "../controllers/category.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/admin.middleware.js";

const categoryRouter = Router();

//create category
categoryRouter.post("/", protect, adminOnly, categoryController.createCategory);

//get all category
categoryRouter.get("/", categoryController.getAllCategory);

//get one category
categoryRouter.get("/:id", categoryController.getCategory);

//update category
categoryRouter.patch("/:id", protect, adminOnly, categoryController.updateCategory);

//delete category
categoryRouter.delete("/:id", protect, adminOnly, categoryController.deleteCategory);

export default categoryRouter;
