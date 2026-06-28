import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const otpsFilePath = path.join(process.cwd(), "src/data/otps.json");
const usersFilePath = path.join(process.cwd(), "src/data/users.json");

export async function POST(request) {
  try {
    const { phone, otp, isFirebaseVerified } = await request.json();
    if (!phone) {
      return NextResponse.json({ error: "Phone number is required" }, { status: 400 });
    }

    if (!isFirebaseVerified) {
      if (!otp) {
        return NextResponse.json({ error: "OTP is required" }, { status: 400 });
      }

      // Verify OTP
      if (!fs.existsSync(otpsFilePath)) {
        return NextResponse.json({ error: "Invalid OTP session" }, { status: 400 });
      }

      const otps = JSON.parse(fs.readFileSync(otpsFilePath, "utf8"));
      const entry = otps[phone];

      if (!entry) {
        return NextResponse.json({ error: "No OTP request found for this phone number" }, { status: 400 });
      }

      if (entry.otp !== otp) {
        return NextResponse.json({ error: "Incorrect OTP code" }, { status: 400 });
      }

      if (Date.now() > entry.expiresAt) {
        return NextResponse.json({ error: "OTP code has expired" }, { status: 400 });
      }

      // OTP validated. Delete from registry.
      delete otps[phone];
      fs.writeFileSync(otpsFilePath, JSON.stringify(otps, null, 2));
    }

    // Register/Fetch User
    if (!fs.existsSync(usersFilePath)) {
      fs.writeFileSync(usersFilePath, JSON.stringify([]));
    }
    const users = JSON.parse(fs.readFileSync(usersFilePath, "utf8"));
    let user = users.find(u => u.phone === phone);

    if (!user) {
      // Create new user record
      user = {
        id: "usr_" + Math.random().toString(36).substr(2, 9),
        phone,
        createdAt: new Date().toISOString()
      };
      users.push(user);
      fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
    }

    return NextResponse.json({
      success: true,
      message: "Authentication successful",
      user: {
        id: user.id,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 });
  }
}
