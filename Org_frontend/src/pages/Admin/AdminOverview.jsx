// src/pages/Admin/AdminOverview.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { 
  BookOpen, Users, Terminal, ArrowRight, Settings, 
  Plus, Edit, Video, BarChart3, AlertCircle 
} from 'lucide-react';
import axiosClient from '../../utils/axiosClient';

const AdminOverview = () => {
  const [stats, setStats] = useState({
    totalProblems: 0,
    totalUsers: 0,
    totalSubmissions: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosClient.get('/problem/getAllProblem');
        setStats(prev => ({ ...prev, totalProblems: res.data.length }));
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const adminActions = [
    { title: 'Create Problem', desc: 'Add new challenges', icon: Plus, path: '/admin/create', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { title: 'Manage Content', desc: 'Edit existing problems', icon: Edit, path: '/admin/delete', color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Video Solutions', desc: 'Upload tutorials', icon: Video, path: '/admin/videos', color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { title: 'Analytics', desc: 'View insights', icon: BarChart3, path: '/admin/analytics', color: 'text-cyan-400', bg: 'bg-cyan-500/10' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-cyan-400"><BookOpen size={60} /></div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Total Problems</p>
          <div className="text-3xl font-bold text-white mb-2">{stats.totalProblems}</div>
          <div className="text-xs text-green-400 flex items-center gap-1">+12% this week</div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-purple-400"><Users size={60} /></div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Active Users</p>
          <div className="text-3xl font-bold text-white mb-2">{stats.totalUsers}</div>
          <div className="text-xs text-purple-400">Live Count</div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-amber-400"><Terminal size={60} /></div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Submissions</p>
          <div className="text-3xl font-bold text-white mb-2">{stats.totalSubmissions}</div>
          <div className="text-xs text-slate-500">Last 24 hours</div>
        </div>
      </div>

      {/* Control Panel Grid */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Settings size={18} className="text-cyan-400" /> Control Center
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {adminActions.map((action, index) => (
            <Link key={index} to={action.path} className="block group">
              <div className="h-full bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:bg-slate-900/80 group-hover:shadow-lg">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${action.bg} ${action.color}`}>
                    <action.icon size={24} />
                  </div>
                  <ArrowRight size={20} className="text-slate-600 group-hover:text-white transition-colors -translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-100 transition-colors">{action.title}</h3>
                <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">{action.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Notice */}
      <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle size={20} className="text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-bold text-amber-400">System Notice</h4>
          <p className="text-xs text-amber-200/70 mt-1">Database maintenance scheduled for Sunday at 02:00 UTC.</p>
        </div>
      </div>

    </div>
  );
};

export default AdminOverview;