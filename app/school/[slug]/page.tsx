'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { School, MapPin, Phone, Mail, GraduationCap, Calendar, Bell } from 'lucide-react';

export default function SchoolPublicPage({ params }: { params: { slug: string } }) {
  const [school, setSchool] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchool = async () => {
      try {
        const res = await axios.get(`/api/schools/${params.slug}`);
        setSchool(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSchool();
  }, [params.slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!school) return <div className="min-h-screen flex items-center justify-center">School not found</div>;

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero */}
      <div className="bg-blue-600 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="bg-white/20 p-6 rounded-3xl backdrop-blur-md">
            <School className="w-16 h-16" />
          </div>
          <div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{school.name}</h1>
            <div className="flex flex-wrap gap-4 mt-4 text-blue-100">
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {school.address || 'Indonesia'}</div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> {school.phone || '-'}</div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> {school.email || '-'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto py-16 px-6 grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <GraduationCap className="text-blue-600" /> Vision & Mission
            </h2>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-2">Vision</h3>
              <p className="text-gray-600 mb-6">{school.vision || 'To be a leading educational institution in Indonesia.'}</p>
              <h3 className="font-bold text-gray-900 mb-2">Mission</h3>
              <p className="text-gray-600">{school.mission || 'Providing high-quality education and character building.'}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Bell className="text-blue-600" /> Latest News
            </h2>
            <div className="space-y-6">
              {school.news?.length > 0 ? school.news.map((item: any) => (
                <div key={item.id} className="border-b border-gray-100 pb-6 last:border-0">
                  <h3 className="font-bold text-lg text-gray-900 hover:text-blue-600 transition-colors cursor-pointer">{item.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{new Date(item.createdAt).toLocaleDateString()}</p>
                  <p className="text-gray-600 mt-3 line-clamp-2">{item.content}</p>
                </div>
              )) : <p className="text-gray-400 italic">No news available.</p>}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
            <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" /> Announcements
            </h3>
            <div className="space-y-4">
              {school.announcements?.length > 0 ? school.announcements.map((item: any) => (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-blue-100">
                  <h4 className="font-bold text-blue-900 text-sm">{item.title}</h4>
                  <p className="text-blue-700 text-xs mt-1">{item.content}</p>
                </div>
              )) : <p className="text-blue-400 text-sm italic">No announcements.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
