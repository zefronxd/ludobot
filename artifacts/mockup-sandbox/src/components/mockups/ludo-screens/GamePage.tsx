import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dice5, User, Bot } from 'lucide-react';
import './_ludo.css';

export function GamePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans-game overflow-hidden mx-auto relative shadow-2xl">
      {/* Status Bar */}
      <div className="pt-8 pb-4 px-6 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-10 flex flex-col items-center justify-center">
        <div className="text-sm text-slate-400 uppercase tracking-widest font-bold mb-1">Current Turn</div>
        <div className="text-xl font-game text-glow animate-float text-green-400">It is your chance!</div>
      </div>

      {/* Game Area */}
      <div className="flex-1 relative p-4 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 to-slate-950">

        {/* Top Players */}
        <div className="absolute top-4 left-4 right-4 flex justify-between z-10">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-red-950 border-2 border-red-500 glow-box-red flex items-center justify-center shadow-lg">
              <Bot className="w-6 h-6 text-red-500" />
            </div>
            <Badge variant="outline" className="bg-red-950/80 text-red-400 border-red-500/50 backdrop-blur-sm">
              🤖 Bot
            </Badge>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-blue-950 border-2 border-blue-500 glow-box-blue flex items-center justify-center shadow-lg">
              <User className="w-6 h-6 text-blue-500" />
            </div>
            <Badge variant="outline" className="bg-blue-950/80 text-blue-400 border-blue-500/50 backdrop-blur-sm">
              Alex
            </Badge>
          </div>
        </div>

        {/* Bottom Players */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between z-10 items-end">
          <div className="flex flex-col items-center gap-2">
            <Badge variant="outline" className="bg-green-950/80 text-green-400 border-green-500/80 backdrop-blur-sm font-bold">
              You
            </Badge>
            <div className="w-16 h-16 rounded-full bg-green-950 border-4 border-green-500 glow-box-green flex items-center justify-center relative shadow-xl">
              <User className="w-8 h-8 text-green-500" />
              <div className="absolute -inset-2 rounded-full border-2 border-green-500/40 animate-ping" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Badge variant="outline" className="bg-yellow-950/80 text-yellow-400 border-yellow-500/50 backdrop-blur-sm">
              Sarah
            </Badge>
            <div className="w-12 h-12 rounded-full bg-yellow-950 border-2 border-yellow-500 glow-box-yellow flex items-center justify-center shadow-lg">
              <User className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Board Container */}
        <div className="w-[300px] h-[300px] bg-slate-900 border-4 border-slate-700 rounded-2xl relative shadow-2xl overflow-hidden board-glow z-0 shrink-0">
          {/* Quadrants */}
          <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-red-950/30 border-r-2 border-b-2 border-slate-800/80 flex items-center justify-center p-4">
             <div className="w-full h-full rounded-xl bg-red-900/20 border-2 border-red-500/30 flex flex-wrap gap-2 items-center justify-center p-2">
                <div className="w-6 h-6 rounded-full bg-red-950 border border-red-500/50" />
                <div className="w-6 h-6 rounded-full bg-red-950 border border-red-500/50" />
                <div className="w-6 h-6 rounded-full bg-red-950 border border-red-500/50" />
                <div className="w-6 h-6 rounded-full bg-red-500 border border-white shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
             </div>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-950/30 border-l-2 border-b-2 border-slate-800/80 flex items-center justify-center p-4">
             <div className="w-full h-full rounded-xl bg-blue-900/20 border-2 border-blue-500/30 flex flex-wrap gap-2 items-center justify-center p-2">
                <div className="w-6 h-6 rounded-full bg-blue-950 border border-blue-500/50" />
                <div className="w-6 h-6 rounded-full bg-blue-950 border border-blue-500/50" />
                <div className="w-6 h-6 rounded-full bg-blue-950 border border-blue-500/50" />
                <div className="w-6 h-6 rounded-full bg-blue-950 border border-blue-500/50" />
             </div>
          </div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-green-950/30 border-r-2 border-t-2 border-slate-800/80 flex items-center justify-center p-4">
             <div className="w-full h-full rounded-xl bg-green-900/20 border-2 border-green-500/30 flex flex-wrap gap-2 items-center justify-center p-2">
                <div className="w-6 h-6 rounded-full bg-green-950 border border-green-500/50" />
                <div className="w-6 h-6 rounded-full bg-green-950 border border-green-500/50" />
                <div className="w-6 h-6 rounded-full bg-green-950 border border-green-500/50" />
                <div className="w-6 h-6 rounded-full bg-green-950 border border-green-500/50" />
             </div>
          </div>
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-yellow-950/30 border-l-2 border-t-2 border-slate-800/80 flex items-center justify-center p-4">
             <div className="w-full h-full rounded-xl bg-yellow-900/20 border-2 border-yellow-500/30 flex flex-wrap gap-2 items-center justify-center p-2">
                <div className="w-6 h-6 rounded-full bg-yellow-950 border border-yellow-500/50" />
                <div className="w-6 h-6 rounded-full bg-yellow-950 border border-yellow-500/50" />
                <div className="w-6 h-6 rounded-full bg-yellow-950 border border-yellow-500/50" />
                <div className="w-6 h-6 rounded-full bg-yellow-950 border border-yellow-500/50" />
             </div>
          </div>
          
          {/* Center Area */}
          <div className="absolute inset-0 m-auto w-20 h-20 bg-slate-900 border-4 border-slate-800 rounded-sm z-10 flex items-center justify-center shadow-inner">
             <div className="w-12 h-12 bg-slate-800 border-2 border-slate-700 rotate-45 flex items-center justify-center shadow-inner">
               <div className="w-4 h-4 bg-slate-900 rounded-full" />
             </div>
          </div>
          
          {/* Active Pieces on Path */}
          <div className="absolute top-[52%] left-[10%] w-6 h-6 bg-green-500 rounded-full border-2 border-white shadow-[0_4px_10px_rgba(34,197,94,0.8)] z-20" />
          <div className="absolute top-[10%] left-[52%] w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-[0_4px_10px_rgba(59,130,246,0.8)] z-20" />
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-6 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 z-10 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        <Button 
          className="w-full h-16 text-xl font-game uppercase tracking-wider bg-gradient-to-b from-yellow-400 to-yellow-600 text-slate-950 hover:opacity-90 animate-pulse-gold border border-yellow-300/50 shadow-[0_0_25px_rgba(250,204,21,0.6)] rounded-2xl flex items-center justify-center gap-3 transition-transform active:scale-95"
        >
          <Dice5 className="w-8 h-8 fill-slate-950/20" />
          Roll Dice
        </Button>
      </div>
    </div>
  );
}