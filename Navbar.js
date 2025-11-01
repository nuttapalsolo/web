// app/components/Navbar.js

'use client'; 

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react'; 

export default function Navbar() {
  // ดึงสถานะ session
  const { data: session, status } = useSession();
  const isLoading = status === 'loading';
  const isAdmin = session?.user?.role === 'admin';

  const handleLogout = () => {
    // เรียกใช้ signOut function ของ NextAuth.js
    signOut({ callbackUrl: '/login' }); 
  };

  return (
    <nav className="bg-gray-800 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo/Home Link */}
        <Link href="/" className="text-xl font-bold text-white hover:text-gray-300 transition duration-150">
          User Management System
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-4">
          
          {/* ลิงก์ Admin */}
          {isAdmin && (
            <Link href="/admin" className="text-white hover:text-red-400 font-medium transition duration-150">
              👑 Admin Dashboard
            </Link>
          )}

          {isLoading ? (
            <div className="text-gray-400">...</div>
          ) : (
            <>
              {session ? (
                // แสดงเมื่อล็อกอินแล้ว
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-300">
                    สวัสดี, {session.user.name} ({session.user.role})
                  </span>
                  <button
                    onClick={handleLogout}
                    className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded hover:bg-red-700 transition duration-150"
                  >
                    ออกจากระบบ
                  </button>
                </div>
              ) : (
                // แสดงเมื่อยังไม่ได้ล็อกอิน
                <>
                  <Link href="/login" className="text-white hover:text-green-400 transition duration-150">
                    ล็อกอิน
                  </Link>
                  <Link href="/register" className="px-3 py-1 text-sm font-medium text-gray-800 bg-white rounded hover:bg-gray-200 transition duration-150">
                    ลงทะเบียน
                  </Link>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
}