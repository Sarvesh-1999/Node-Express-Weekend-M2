import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers && req.headers.authorization.split(" ")[1];

    if (!token) {
      return res.status(400).json({
        succes: false,
        message: "Token required!! please login first",
      });
    }

    const decodedUserInfo = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decodedUserInfo);
    req.userInfo = decodedUserInfo;

    next();
  } catch (error) {
    res.status(500).json({
      succes: false,
      message: "Access denied",
    });
  }
};
