import express from "express";
import { createCourse, getCourses } from "../controllers/course.controller.js"; 
import { authenticateToken } from "../utils/jwt.js";
const router = express.Router();

router.get("/",authenticateToken, getCourses);
router.post("/create", authenticateToken,createCourse);
// router.get("/:id", getCourse);
// router.put("/:id", updateCourse);
// router.delete("/:id", deleteCourse);


export default router;