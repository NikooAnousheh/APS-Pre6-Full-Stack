import express from "express";
import {
  createDirectory,
  readDirectories,
  readTasksByDirectory,
  updateDirectory,
  deleteDirectory,
} from "../controllers/directory.controller.js";

const router = express.Router();

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.post("/", createDirectory);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.get("/", readDirectories);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.get("/:id/tasks", readTasksByDirectory);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.put("/:id", updateDirectory);

/**
 * @URL 
 * @Method 
 * @Status 
 * @Description 
 */
router.delete("/:id", deleteDirectory);

export default router;
