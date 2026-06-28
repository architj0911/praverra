import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import fs from "fs";
import path from "path";

const usersFilePath = path.join(process.cwd(), "src/data/users.json");

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Email OTP",
      credentials: {
        email: { label: "Email", type: "text" },
        phone: { label: "Phone", type: "text" },
        otp: { label: "OTP", type: "text" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.otp) {
          throw new Error("Email and OTP are required");
        }

        const email = credentials.email.toLowerCase().trim();
        const otp = credentials.otp.trim();
        const phone = credentials.phone ? credentials.phone.trim() : "";

        // 1. Verify OTP against the stored dictionary
        const otpsFilePath = path.join(process.cwd(), "src/data/email_otps.json");
        if (!fs.existsSync(otpsFilePath)) {
          throw new Error("Verification session expired");
        }

        const otps = JSON.parse(fs.readFileSync(otpsFilePath, "utf8"));
        const entry = otps[email];

        if (!entry) {
          throw new Error("No verification request found for this email");
        }

        if (entry.otp !== otp) {
          throw new Error("Incorrect verification code");
        }

        if (Date.now() > entry.expiresAt) {
          throw new Error("Verification code has expired");
        }

        // Clean up OTP from registry after successful validation
        delete otps[email];
        fs.writeFileSync(otpsFilePath, JSON.stringify(otps, null, 2));

        // 2. Fetch or Register the User in our local users database
        if (!fs.existsSync(usersFilePath)) {
          fs.writeFileSync(usersFilePath, JSON.stringify([]));
        }
        const users = JSON.parse(fs.readFileSync(usersFilePath, "utf8"));
        let user = users.find(u => u.email === email);

        if (!user) {
          // Create new user record
          user = {
            id: "usr_" + Math.random().toString(36).substr(2, 9),
            email,
            phone,
            createdAt: new Date().toISOString()
          };
          users.push(user);
          fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
        } else if (phone) {
          // Update phone number if it is different
          if (user.phone !== phone) {
            user.phone = phone;
            fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
          }
        }

        return {
          id: user.id,
          email: user.email,
          phone: user.phone || ""
        };
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.phone = user.phone;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.phone = token.phone || "";
      }
      return session;
    }
  },
  secret: process.env.NEXTAUTH_SECRET || "praverra-luxury-secret-key-12345",
  pages: {
    signIn: "/auth"
  }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
