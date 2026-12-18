import { NextResponse } from "next/server";
import {
  checkCredentials,
  signToken,
  COOKIE_NAME,
  getAuthConfigProblem,
  isLoginLocked,
  recordFailedLogin,
  clearFailedLogins,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const configProblem = getAuthConfigProblem();
    if (configProblem) {
      return NextResponse.json({ error: configProblem }, { status: 503 });
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isLoginLocked(ip)) {
      return NextResponse.json(
        { error: "Too many failed attempts. Please wait 15 minutes and try again." },
        { status: 429 }
      );
    }

    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 }
      );
    }

    const isValid = checkCredentials(String(username), String(password));
    if (!isValid) {
      recordFailedLogin(ip);
      return NextResponse.json(
        { error: "Invalid username or password" },
        { status: 401 }
      );
    }

    clearFailedLogins(ip);
    const token = signToken(String(username));
    const response = NextResponse.json({
      success: true,
      message: "Authentication successful",
      user: { username },
    });

    // 7 days cookie
    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error during login" },
      { status: 500 }
    );
  }
}
