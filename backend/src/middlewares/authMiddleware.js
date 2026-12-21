
import jwt from "jsonwebtoken";

async function authMiddleware(req, res, next) {
  try {
    const token = req.cookies?.token;

    // Checking if there is no token
    if (!token) {
      return res.status(401).send({
        success: false,
        message: "Token Not Found",
      });
    }

    // Decoding token
    const userPayload = jwt.verify(token, process.env.JWT_SECRET);

    req.user = userPayload;
    next();
  } catch (error) {
    return res.status(401).send({
      success: false,
      message: "Invalid or Expired Token",
    });
  }
}

export default authMiddleware;
