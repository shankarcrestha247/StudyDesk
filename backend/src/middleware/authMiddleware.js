import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

// Checks if person is logged in (valid cookie) and account is not disabled.
export async function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  const user = await findById(decoded.id);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }
  if (!user.is_active) {
    throw new AppError("Your account has been disabled", 401);
  }

  req.userId = user.id;
  next();
}

export function restrictTo(...roles) {
  return async (req, res, next) => {
    const user = await findById(req.userId);
    if (!user) {
      throw new AppError("User no longer exists", 401);
    }
    if (!roles.includes(user.role)) {
      throw new AppError("You do not have permission to do this", 403);
    }
    req.user = user;
    next();
  };
}

export async function requireProfilePicture(req, res, next) {
  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }
  if (user.role === "student" && !user.avatar_url) {
    throw new AppError("Please add a profile picture to continue", 403);
  }
  req.user = user;
  next();
}