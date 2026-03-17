import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PlayerArena from './client-player/PlayerArena';
import AdminDashboard from './client-admin/AdminDashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PlayerArena />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
      
      {/* Dev Navigation Helper */}
      <div className="fixed bottom-4 left-4 flex gap-2 z-50">
        <Link to="/" className="bg-zinc-800 text-white text-[10px] px-3 py-1 rounded border border-white/10 hover:bg-zinc-700">Arena</Link>
        <Link to="/admin" className="bg-zinc-800 text-white text-[10px] px-3 py-1 rounded border border-white/10 hover:bg-zinc-700">Admin</Link>
      </div>
    </Router>
  );
}
