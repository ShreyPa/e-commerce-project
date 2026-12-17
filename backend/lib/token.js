import jwt from "jsonwebtoken";

const TOKEN_COOKIE = "accessToken";
const TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

export const generateToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: TOKEN_TTL_SECONDS });

export const setTokenCookie = (res, token) => {
  res.cookie(TOKEN_COOKIE, token, {
    httpOnly: true, // not readable from JavaScript, protects against XSS
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict", // protects against CSRF
    maxAge: TOKEN_TTL_SECONDS * 1000,
  });
};

export const clearTokenCookie = (res) => {
  res.clearCookie(TOKEN_COOKIE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
};

export const getTokenFromRequest = (req) => req.cookies?.[TOKEN_COOKIE];
