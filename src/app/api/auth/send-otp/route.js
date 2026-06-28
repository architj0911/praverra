import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const otpsFilePath = path.join(process.cwd(), "src/data/otps.json");

// Ensure otps.json exists
function initOtpsFile() {
  if (!fs.existsSync(otpsFilePath)) {
    fs.writeFileSync(otpsFilePath, JSON.stringify({}));
  }
}

export async function POST(request) {
  try {
    initOtpsFile();
    const { phone } = await request.json();
    if (!phone) {
      return NextResponse.json({ error: "Phone number is required" }, { status: 400 });
    }

    // Generate random 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Read current OTP registry
    const otps = JSON.parse(fs.readFileSync(otpsFilePath, "utf8"));
    
    // Save phone -> OTP mapping
    otps[phone] = {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes expiry
    };
    
    fs.writeFileSync(otpsFilePath, JSON.stringify(otps, null, 2));

    console.log(`[AUTH] Sent mock OTP ${otp} to phone ${phone}`);

    // Return the OTP in response for local mockup convenience
    return NextResponse.json({
      success: true,
      message: "OTP sent successfully (Simulated)",
      otp: otp // Exposed for mock testing
    });
  } catch (error) {
    console.error("Error sending OTP:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
