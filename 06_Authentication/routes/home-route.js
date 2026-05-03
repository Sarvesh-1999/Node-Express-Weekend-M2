import { Router } from "express";
import { authMiddleware } from "../middlewares/auth-middleware.js";
const router = Router();

router.get("/home", authMiddleware, (req, res) => {
  const { id, username, role } = req.userInfo;

  res.status(200).json({
    success: true,
    message: `Welcome ${username} to Home Page`,
    data: { id, username, role },
  });
});

export default router;
