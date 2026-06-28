import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

const otpsFilePath = path.join(process.cwd(), "src/data/email_otps.json");

export async function POST(request) {
  try {
    const { email } = await request.json();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();
    
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes active window

    // Save in local registry
    const otpsDir = path.dirname(otpsFilePath);
    if (!fs.existsSync(otpsDir)) {
      fs.mkdirSync(otpsDir, { recursive: true });
    }

    let otps = {};
    if (fs.existsSync(otpsFilePath)) {
      otps = JSON.parse(fs.readFileSync(otpsFilePath, "utf8"));
    }

    otps[cleanEmail] = { otp, expiresAt };
    fs.writeFileSync(otpsFilePath, JSON.stringify(otps, null, 2));

    console.log(`[EMAIL AUTH] OTP for ${cleanEmail} generated: ${otp}`);

    // Check if SMTP transport is configured
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    let isRealSent = false;
    let sendError = "";

    if (smtpHost && smtpPort && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: parseInt(smtpPort),
          secure: parseInt(smtpPort) === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass
          }
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || `"Praverra Luxury Bathware" <${smtpUser}>`,
          to: cleanEmail,
          subject: `${otp} is your Praverra verification code`,
          text: `Hello,\n\nYour verification code is ${otp}. It is valid for 10 minutes.\n\nDesigned for perfect flow.\nPraverra Team`,
          html: `
            <div style="background-color:#111416; color:#e1e2e5; padding: 40px; font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid rgba(217, 209, 199, 0.1);">
              <h2 style="color:#cdc5bc; font-size: 24px; border-bottom: 1px solid rgba(217, 209, 199, 0.1); padding-bottom: 20px; text-transform: uppercase; letter-spacing: 0.15em;">Praverra</h2>
              <p style="font-size: 16px; line-height: 1.6; color:#c4c7ca;">Hello,</p>
              <p style="font-size: 16px; line-height: 1.6; color:#c4c7ca;">Use the following verification code to access your registry dashboard. This code is active for 10 minutes.</p>
              <div style="background-color:#191c1e; border: 1px solid rgba(217, 209, 199, 0.15); padding: 24px; text-align: center; border-radius: 8px; margin: 30px 0;">
                <span style="font-size: 32px; font-weight: bold; letter-spacing: 0.25em; color:#ffffff; font-family: monospace;">${otp}</span>
              </div>
              <p style="font-size: 12px; color:#8e9194; margin-top: 40px; border-top: 1px solid rgba(217, 209, 199, 0.05); padding-top: 20px;">
                Designed for perfect flow.<br>
                © 2026 Praverra Luxury Bathware. Panipat, Haryana, India.
              </p>
            </div>
          `
        });
        isRealSent = true;
      } catch (err) {
        console.error("Nodemailer failed to send email:", err);
        sendError = err.message || "SMTP error";
      }
    }

    return NextResponse.json({
      success: true,
      otp: isRealSent ? null : otp, // only return otp in response if SMTP keys are absent
      isRealSent,
      sendError: sendError || null
    });
  } catch (error) {
    console.error("Failed to generate/send Email OTP:", error);
    return NextResponse.json({ error: "Failed to process verification request" }, { status: 500 });
  }
}
