import express from "express";
import {
  createTask,
  readTasks,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";

const router = express.Router();

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.post("/", createTask);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.get("/", readTasks);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.put("/:id", updateTask);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.delete("/:id", deleteTask);

export default router;
