'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Calendar, 
  GraduationCap, 
  Settings, 
  LogOut, 
  Bell, 
  Menu, 
  X,
  School,
  FileText,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) return null;

  const menuItems = getMenuItems(user.role);

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className="fixed inset-y-0 left-0 w-72 bg-white border-r border-gray-100 z-50 shadow-xl lg:shadow-none"
          >
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <GraduationCap className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">SekolahKita</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <nav className="px-4 py-4 space-y-1 overflow-y-auto h-[calc(100vh-100px)]">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                    pathname === item.path
                      ? 'bg-blue-50 text-blue-600 font-bold shadow-sm'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${pathname === item.path ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all font-medium"
              >
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-72' : 'ml-0'}`}>
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md bg-white/80">
          <div className="flex items-center gap-4">
            {!sidebarOpen && (
              <button onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Menu className="w-6 h-6 text-gray-500" />
              </button>
            )}
            <div>
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                {user.school?.name || 'Platform Administration'}
              </h2>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{user.role.replace('_', ' ')}</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-gray-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold shadow-sm border border-blue-200">
                {user.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

function getMenuItems(role: string) {
  const common = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  ];

  if (role === 'superadmin') {
    return [
      ...common,
      { label: 'Manage Schools', icon: School, path: '/dashboard/superadmin/schools' },
      { label: 'Subscription Plans', icon: BarChart3, path: '/dashboard/superadmin/plans' },
      { label: 'Platform Users', icon: Users, path: '/dashboard/superadmin/users' },
      { label: 'Audit Logs', icon: FileText, path: '/dashboard/superadmin/logs' },
      { label: 'Settings', icon: Settings, path: '/dashboard/superadmin/settings' },
    ];
  }

  if (role === 'school_admin') {
    return [
      ...common,
      { label: 'Students', icon: Users, path: '/dashboard/admin/students' },
      { label: 'Teachers', icon: GraduationCap, path: '/dashboard/admin/teachers' },
      { label: 'Classes', icon: BookOpen, path: '/dashboard/admin/classes' },
      { label: 'Schedules', icon: Calendar, path: '/dashboard/admin/schedules' },
      { label: 'News & Events', icon: Bell, path: '/dashboard/admin/news' },
      { label: 'Settings', icon: Settings, path: '/dashboard/admin/settings' },
    ];
  }

  if (role === 'teacher') {
    return [
      ...common,
      { label: 'My Classes', icon: BookOpen, path: '/dashboard/teacher/classes' },
      { label: 'Schedule', icon: Calendar, path: '/dashboard/teacher/schedule' },
      { label: 'Grades', icon: BarChart3, path: '/dashboard/teacher/grades' },
      { label: 'Announcements', icon: Bell, path: '/dashboard/teacher/announcements' },
    ];
  }

  return [
    ...common,
    { label: 'My Grades', icon: BarChart3, path: '/dashboard/student/grades' },
    { label: 'Schedule', icon: Calendar, path: '/dashboard/student/schedule' },
    { label: 'Announcements', icon: Bell, path: '/dashboard/student/announcements' },
  ];
}
