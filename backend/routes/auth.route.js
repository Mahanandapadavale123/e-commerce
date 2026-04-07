import express from "express";

import AuthController from "../controller/auth.controller.js";

const router = express.Router();


// Example auth route     
router.post("/signup", AuthController.signup);
router.post("/login", AuthController.login);
router.post("/logout", AuthController.logout);
router.post("/refresh-token", AuthController.refreshToken);

export default router;