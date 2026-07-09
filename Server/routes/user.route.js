import { Router } from "express";
import userController from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/admin.middleware.js";

const userRouter = Router();

//register user
userRouter.post("/register", userController.register);

//login user
userRouter.post("/login", userController.login);

//logout
userRouter.post("/logout", userController.logout);

//current user
userRouter.get("/me", protect, userController.me);

//delete user account
userRouter.delete("/:id", protect, adminOnly, userController.deleteUser);

//update user
userRouter.patch("/:id", protect, userController.updateUser);

//get profile
userRouter.get("/:id", protect, userController.profile);

//get all users
userRouter.get("/", protect, adminOnly, userController.getAllUsers);

export default userRouter;
