import express from "express";
import {
  createUser,
  readUsers,
  updateUser,
  deleteUser,
  getTasksOfUser,
  verifyUserEmail,
  loginUser,
} from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/authMiddleWare.js";

const router = express.Router();

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.post("/", createUser);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.get("/", readUsers);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.put("/:id", updateUser);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.delete("/:id", deleteUser);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.get("/tasks",authMiddleware, getTasksOfUser);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.get("/verify/:id/:token", verifyUserEmail);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.get("/login", loginUser);

export default router;
