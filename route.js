// /app/api/auth/[...nextauth]/route.js

import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// *** แก้ไข: ลองเปลี่ยนเป็น 3 ระดับ ***
import connectDB from '../../../lib/db'; 
import User from '../../../models/user'; 

import bcrypt from 'bcrypt'; 
// ... (โค้ด authOptions ที่เหลือ) ...// ... (โค้ด authOptions ที่เหลือ) ...
export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: { email: { label: "Email", type: "text" }, password: { label: "Password", type: "password" } },
      async authorize(credentials) {
        await connectDB();
        const user = await User.findOne({ email: credentials.email }).select('+password');
        if (!user) throw new Error("ไม่พบผู้ใช้ด้วยอีเมลนี้");
        
        const isMatch = await bcrypt.compare(credentials.password, user.password);
        if (!isMatch) throw new Error("รหัสผ่านไม่ถูกต้อง");

        return { id: user._id.toString(), name: user.name, email: user.email, role: user.role };
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.role = token.role;
        session.user.id = token.id;
      }
      return session;
    },
  },
  pages: { signIn: '/login' },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };