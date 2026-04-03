'use client';

import React, { useEffect, useState } from 'react';
import { Users, GraduationCap, BookOpen, Calendar, Bell, ArrowUpRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) return null;

  const stats = [
    { label: 'Total Students', value: '450', icon: Users, color: 'blue', change: '+12%' },
    { label: 'Total Teachers', value: '32', icon: GraduationCap, color: 'green', change: '+2' },
    { label: 'Active Classes', value: '18', icon: BookOpen, color: 'purple', change: '0' },
    { label: 'Schedules', value: '124', icon: Calendar, color: 'orange', change: '+5%' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back, {user.name}!</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center gap-2 shadow-sm">
            <Bell className="w-4 h-4" />
            Notifications
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-100">
            <Plus className="w-4 h-4" />
            Add New Data
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-500'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1 tracking-tight">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Students Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">Recent Activity</h3>
            <button className="text-blue-600 text-sm font-bold hover:underline flex items-center gap-1">
              View All <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Class</th>
                  <th className="px-6 py-4">NISN</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <StudentRow name="Ahmad Fauzi" class="XII IPA 1" nisn="0012345678" status="Active" />
                <StudentRow name="Siti Aminah" class="XII IPS 2" nisn="0098765432" status="Active" />
                <StudentRow name="Budi Santoso" class="XI IPA 3" nisn="0055443322" status="Active" />
                <StudentRow name="Lani Wijaya" class="X IPA 1" nisn="0011223344" status="Active" />
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Announcements */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight">School News</h3>
            <div className="space-y-4">
              <NewsItem title="Final Exams Schedule Released" date="2 hours ago" />
              <NewsItem title="School Anniversary Celebration" date="1 day ago" />
              <NewsItem title="New Library Books Available" date="3 days ago" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-2xl text-white shadow-lg shadow-blue-100">
            <h3 className="text-lg font-bold mb-2 tracking-tight">Subscription Plan</h3>
            <p className="text-blue-100 text-sm mb-6 leading-relaxed">Your school is currently on the <span className="font-bold text-white">Premium Plan</span>. 85% of student capacity used.</p>
            <div className="w-full bg-blue-800/50 h-2 rounded-full mb-6">
              <div className="bg-white h-full rounded-full w-[85%]"></div>
            </div>
            <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all text-sm shadow-sm">
              Upgrade Storage
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentRow({ name, class: className, nisn, status }: any) {
  return (
    <tr className="hover:bg-gray-50/50 transition-colors group">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-xs group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
            {name.charAt(0)}
          </div>
          <span className="text-sm font-semibold text-gray-900">{name}</span>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{className}</td>
      <td className="px-6 py-4 text-sm text-gray-500 font-mono">{nisn}</td>
      <td className="px-6 py-4">
        <span className="bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
          {status}
        </span>
      </td>
    </tr>
  );
}

function NewsItem({ title, date }: any) {
  return (
    <div className="flex gap-4 group cursor-pointer">
      <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0 group-hover:scale-150 transition-transform"></div>
      <div>
        <h4 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">{title}</h4>
        <p className="text-xs text-gray-400 mt-1">{date}</p>
      </div>
    </div>
  );
}
