import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Play, Users, ArrowRight } from 'lucide-react';
import './_ludo.css';

export function HomePage() {
  const [joinCode, setJoinCode] = useState('');

  return (
    <div className="min-h-[100dvh] w-full max-w-[390px] mx-auto bg-slate-950 flex flex-col items-center justify-between py-12 px-6 relative overflow-hidden font-sans-game">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950 pointer-events-none"></div>
      
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[30%] bg-blue-600/20 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[30%] bg-purple-600/20 blur-[100px] rounded-full"></div>

      {/* Header / Logo */}
      <div className="relative z-10 flex flex-col items-center mt-8 animate-float">
        <div className="flex gap-2 mb-4">
          <div className="w-8 h-8 bg-green-500 rounded-md glow-box-green border-2 border-green-300/50"></div>
          <div className="w-8 h-8 bg-red-500 rounded-md glow-box-red border-2 border-red-300/50"></div>
          <div className="w-8 h-8 bg-blue-500 rounded-md glow-box-blue border-2 border-blue-300/50"></div>
          <div className="w-8 h-8 bg-yellow-500 rounded-md glow-box-yellow border-2 border-yellow-300/50"></div>
        </div>
        <h1 className="text-6xl text-white font-game tracking-wider text-glow bg-clip-text bg-gradient-to-b from-white to-white/70">
          LUDO
        </h1>
        <p className="text-indigo-200 mt-2 font-semibold tracking-widest text-sm uppercase opacity-80">
          King of the Board
        </p>
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 w-full flex flex-col gap-6 mt-12 mb-8">
        
        {/* Create Room */}
        <div className="flex flex-col gap-3">
          <Button 
            className="w-full h-16 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-lg font-bold border-2 border-indigo-400/30 shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all"
          >
            <Play className="w-6 h-6 mr-2 fill-white" />
            CREATE ROOM
          </Button>
        </div>

        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-slate-700/50"></div>
          <span className="flex-shrink-0 mx-4 text-slate-500 text-sm font-bold">OR</span>
          <div className="flex-grow border-t border-slate-700/50"></div>
        </div>

        {/* Join Room */}
        <div className="flex flex-col gap-3 bg-slate-900/50 p-5 rounded-3xl border border-slate-800/80 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-1 text-slate-300">
            <Users className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-lg">Join a Room</h3>
          </div>
          
          <div className="flex gap-2">
            <Input 
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              placeholder="Enter Room Code"
              className="h-14 bg-slate-950/80 border-slate-700 text-center text-xl font-bold tracking-widest text-white placeholder:text-slate-600 placeholder:font-normal placeholder:tracking-normal focus-visible:ring-indigo-500 focus-visible:border-indigo-500 rounded-xl uppercase"
              maxLength={6}
            />
            <Button 
              disabled={!joinCode || joinCode.length < 4}
              className="h-14 w-14 shrink-0 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-[0_0_15px_rgba(16,185,129,0.3)] disabled:opacity-50 disabled:shadow-none transition-all"
            >
              <ArrowRight className="w-6 h-6" />
            </Button>
          </div>
        </div>

      </div>

      {/* Footer Nav Space / Decorative */}
      <div className="relative z-10 text-slate-600 text-xs font-semibold tracking-widest uppercase mb-4">
        v1.0.0 • Telegram Mini App
      </div>
    </div>
  );
}