import express from "express";
import {register, login, logout} from "../controllers/auth.controller.js";
import {authenticateToken} from '../utils/jwt.js'
const router = express.Router();

router.get("/",(req , res )=> {
    res.send("API is running")
    console.log("API is running")
})
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
// router.get("/profile", getProfile);

export default router; 