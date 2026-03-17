import React, { useState, useEffect } from 'react';
import { Trophy, Flag, Terminal, ShieldCheck, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Challenge, User, Solve } from '../shared/types';
import { io } from 'socket.io-client';

const socket = io();

export default function PlayerArena() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [leaderboard, setLeaderboard] = useState<User[]>([]);
  const [solves, setSolves] = useState<Solve[]>([]);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [flagInput, setFlagInput] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

  // Mock current user for demo
  const currentUser = { id: 'player-1', username: 'PlayerOne' };

  useEffect(() => {
    fetch('/api/challenges').then(res => res.json()).then(setChallenges);
    fetch('/api/leaderboard').then(res => res.json()).then(setLeaderboard);

    socket.on('newSolve', (solve: Solve) => {
      setSolves(prev => [solve, ...prev].slice(0, 5));
      fetch('/api/leaderboard').then(res => res.json()).then(setLeaderboard);
    });

    return () => { socket.off('newSolve'); };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChallenge) return;

    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        challengeId: selectedChallenge.id,
        flag: flagInput,
        userId: currentUser.id
      })
    });

    const data = await res.json();
    if (data.success) {
      setStatus({ type: 'success', msg: `Correct! +${data.points} points` });
      setFlagInput('');
      setTimeout(() => setStatus(null), 3000);
    } else {
      setStatus({ type: 'error', msg: data.message || 'Wrong flag!' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8 font-mono">
      {/* Header */}
      <header className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
        <div className="flex items-center gap-3">
          <Terminal className="text-emerald-500 w-8 h-8" />
          <h1 className="text-2xl font-bold tracking-tighter uppercase">CTF-Builder Arena</h1>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <UserIcon className="w-4 h-4 text-zinc-500" />
            <span>{currentUser.username}</span>
          </div>
          <div className="bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full border border-emerald-500/20">
            Rank #1
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-8">
          <section>
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
              <Flag className="w-4 h-4" /> Active Challenges
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challenges.map(ch => (
                <motion.button
                  key={ch.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedChallenge(ch)}
                  className={`p-6 rounded-xl border text-left transition-colors ${
                    selectedChallenge?.id === ch.id 
                      ? 'bg-emerald-500/10 border-emerald-500/50' 
                      : 'bg-zinc-900/50 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-emerald-500 font-bold uppercase">{ch.category}</span>
                    <span className="text-xs text-zinc-500">{ch.points} pts</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1">{ch.title}</h3>
                  <p className="text-sm text-zinc-400 line-clamp-2">{ch.description}</p>
                </motion.button>
              ))}
            </div>
          </section>

          {selectedChallenge && (
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900 border border-white/10 rounded-2xl p-8"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">{selectedChallenge.title}</h2>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  selectedChallenge.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-500' :
                  selectedChallenge.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-500' :
                  'bg-rose-500/20 text-rose-500'
                }`}>
                  {selectedChallenge.difficulty}
                </span>
              </div>
              <p className="text-zinc-300 mb-8 leading-relaxed">
                {selectedChallenge.description}
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <input 
                    type="text"
                    value={flagInput}
                    onChange={(e) => setFlagInput(e.target.value)}
                    placeholder="Enter flag: CTF{...}"
                    className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                  <button 
                    type="submit"
                    className="absolute right-2 top-2 bottom-2 bg-emerald-500 hover:bg-emerald-600 text-black font-bold px-6 rounded-lg transition-colors"
                  >
                    Submit
                  </button>
                </div>
                <AnimatePresence>
                  {status && (
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={`text-sm font-bold ${status.type === 'success' ? 'text-emerald-500' : 'text-rose-500'}`}
                    >
                      {status.msg}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </motion.section>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <section className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-2">
              <Trophy className="w-4 h-4" /> Leaderboard
            </h2>
            <div className="space-y-4">
              {leaderboard.map((user, idx) => (
                <div key={user.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-zinc-600 font-bold w-4">0{idx + 1}</span>
                    <span className="font-medium">{user.username}</span>
                  </div>
                  <span className="text-emerald-500 font-bold">{user.score}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Live Solve Feed
            </h2>
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {solves.map(solve => (
                  <motion.div 
                    key={solve.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xs border-l-2 border-emerald-500 pl-3 py-1"
                  >
                    <span className="text-emerald-500 font-bold">{solve.username}</span>
                    <span className="text-zinc-500"> solved </span>
                    <span className="text-white">Challenge #{solve.challengeId.split('-')[1]}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              {solves.length === 0 && (
                <p className="text-xs text-zinc-600 italic text-center py-4">Waiting for first blood...</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
