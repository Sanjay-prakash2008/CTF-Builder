import React, { useState } from 'react';
import { Plus, Settings, Users, Database as DbIcon, LayoutDashboard, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('challenges');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex font-mono">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 p-6 flex flex-col gap-8">
        <div className="flex items-center gap-3 px-2">
          <Settings className="text-zinc-400 w-6 h-6" />
          <h1 className="font-bold tracking-tighter uppercase">Admin Panel</h1>
        </div>

        <nav className="flex flex-col gap-2">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'challenges', icon: DbIcon, label: 'Challenges' },
            { id: 'users', icon: Users, label: 'User Management' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm ${
                activeTab === item.id ? 'bg-white text-black font-bold' : 'text-zinc-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-12">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Challenge Management</h2>
            <p className="text-zinc-500 mt-1">Create and deploy new security puzzles.</p>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors">
            <Plus className="w-5 h-5" /> New Challenge
          </button>
        </header>

        <div className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-zinc-500 uppercase text-[10px] tracking-widest">
              <tr>
                <th className="px-6 py-4 font-bold">Title</th>
                <th className="px-6 py-4 font-bold">Category</th>
                <th className="px-6 py-4 font-bold">Points</th>
                <th className="px-6 py-4 font-bold">Difficulty</th>
                <th className="px-6 py-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-medium">Welcome to the Arena</td>
                <td className="px-6 py-4 text-emerald-500">Web</td>
                <td className="px-6 py-4">100</td>
                <td className="px-6 py-4">
                  <span className="bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded text-[10px] font-bold">EASY</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-zinc-500 hover:text-rose-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
