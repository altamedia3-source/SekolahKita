import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, School, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="border-b border-gray-100 py-4 px-6 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">SekolahKita</span>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Login</Link>
          <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Digitalize Your <span className="text-blue-600">School</span> Experience
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            The most comprehensive SaaS platform for Indonesian Senior High Schools. Manage students, teachers, grades, and schedules in one unified system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg flex items-center gap-2 justify-center">
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#features" className="bg-gray-100 text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-200 transition-all flex items-center gap-2 justify-center">
              View Features
            </a>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything Your School Needs</h2>
            <p className="text-gray-600">Powerful features designed specifically for Indonesian SMA education system.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<School className="w-8 h-8 text-blue-600" />}
              title="Multi-Tenant Architecture"
              description="Each school gets its own isolated environment with custom branding and data security."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8 text-green-600" />}
              title="Role-Based Access"
              description="Dedicated dashboards for Admins, Teachers, and Students with tailored features."
            />
            <FeatureCard
              icon={<ShieldCheck className="w-8 h-8 text-purple-600" />}
              title="Secure & Scalable"
              description="Built on modern technology to ensure your school's data is always safe and accessible."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <GraduationCap className="text-blue-600 w-6 h-6" />
            <span className="text-lg font-bold text-gray-900">SekolahKita</span>
          </div>
          <p className="text-gray-500 text-sm">© 2026 SekolahKita SaaS. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
    >
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  );
}
