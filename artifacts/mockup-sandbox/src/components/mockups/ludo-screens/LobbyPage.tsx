import React, { useState } from "react";
import { Copy, Users, Play, Crown, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import "./_ludo.css";

export function LobbyPage() {
  const [copied, setCopied] = useState(false);
  const roomCode = "ABC1234";

  const handleCopy = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    toast.success("Room code copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const players = [
    { id: 1, name: "You (Host)", color: "red", isHost: true, joined: true },
    { id: 2, name: "CryptoKing", color: "blue", isHost: false, joined: true },
    { id: 3, name: "Waiting...", color: "green", isHost: false, joined: false },
    { id: 4, name: "Waiting...", color: "yellow", isHost: false, joined: false },
  ];

  const getColorClasses = (color: string, joined: boolean) => {
    if (!joined) return "border-slate-700/50 bg-slate-800/30 text-slate-500 border-dashed";
    
    switch (color) {
      case "red": return "bg-red-500/10 border-red-500 text-red-50 glow-box-red";
      case "blue": return "bg-blue-500/10 border-blue-500 text-blue-50 glow-box-blue";
      case "green": return "bg-green-500/10 border-green-500 text-green-50 glow-box-green";
      case "yellow": return "bg-yellow-500/10 border-yellow-500 text-yellow-50 glow-box-yellow";
      default: return "";
    }
  };

  const getAvatarClasses = (color: string, joined: boolean) => {
    if (!joined) return "bg-slate-800 border-2 border-slate-700 border-dashed text-slate-600";
    
    switch (color) {
      case "red": return "bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.6)] border-2 border-red-300";
      case "blue": return "bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.6)] border-2 border-blue-300";
      case "green": return "bg-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.6)] border-2 border-green-300";
      case "yellow": return "bg-yellow-500 text-white shadow-[0_0_15px_rgba(234,179,8,0.6)] border-2 border-yellow-300";
      default: return "";
    }
  };

  const getPawnShape = (color: string, joined: boolean) => {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 drop-shadow-md">
        <path d="M12 2C10.3431 2 9 3.34315 9 5C9 6.20816 9.71447 7.2497 10.75 7.74955V10.6035L6.68536 15.6841C5.63189 17.001 6.56844 19 8.25732 19H15.7427C17.4316 19 18.3681 17.001 17.3146 15.6841L13.25 10.6035V7.74955C14.2855 7.2497 15 6.20816 15 5C15 3.34315 13.6569 2 12 2Z" />
        <path d="M6 20C6 19.4477 6.44772 19 7 19H17C17.5523 19 18 19.4477 18 20V21C18 21.5523 17.5523 22 17 22H7C6.44772 22 6 21.5523 6 21V20Z" />
      </svg>
    );
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#0B1121] text-slate-50 font-sans-game flex flex-col relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[40%] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[40%] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="p-6 pb-2 text-center relative z-10 animate-float">
        <h1 className="text-3xl font-game text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 drop-shadow-sm mb-1">
          LUDO BRAWL
        </h1>
        <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Waiting Lobby</p>
      </div>

      {/* Room Code Card */}
      <div className="px-6 py-4 z-10">
        <div className="bg-slate-800/80 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden shadow-xl">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500"></div>
          
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Room Code</p>
          <div className="flex items-center gap-3">
            <span className="text-4xl font-game tracking-wider text-white text-glow">{roomCode}</span>
            <Button 
              size="icon" 
              variant="ghost" 
              onClick={handleCopy}
              className="h-10 w-10 rounded-full bg-slate-700/50 hover:bg-slate-600 hover:text-white transition-all text-slate-300"
            >
              {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Players List */}
      <div className="flex-1 px-6 py-2 flex flex-col z-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" />
            Players
          </h2>
          <div className="bg-slate-800 px-3 py-1 rounded-full text-sm font-semibold border border-slate-700">
            <span className="text-white">2</span>
            <span className="text-slate-500">/4</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {players.map((player) => (
            <div 
              key={player.id} 
              className={`flex items-center p-3 rounded-xl border transition-all ${getColorClasses(player.color, player.joined)}`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${getAvatarClasses(player.color, player.joined)}`}>
                {player.joined ? getPawnShape(player.color, player.joined) : <Loader2 className="w-5 h-5 animate-spin opacity-50" />}
              </div>
              
              <div className="ml-4 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`font-bold ${player.joined ? 'text-lg' : 'text-base opacity-70'}`}>
                    {player.name}
                  </span>
                  {player.isHost && (
                    <Crown className="w-4 h-4 text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.5)]" />
                  )}
                </div>
                {player.joined ? (
                  <span className="text-xs opacity-80 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
                    Ready
                  </span>
                ) : (
                  <span className="text-xs opacity-70">Waiting for player...</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-6 pt-2 pb-8 mt-auto z-10">
        <div className="flex items-center justify-center gap-2 text-sm text-blue-300/80 mb-4 animate-pulse">
          <Loader2 className="w-4 h-4 animate-spin" />
          Waiting for more players to join...
        </div>
        
        <Button 
          className="w-full h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-game text-xl tracking-wider shadow-[0_0_30px_rgba(79,70,229,0.4)] border-b-4 border-indigo-800 transition-all active:translate-y-1 active:border-b-0"
        >
          START GAME
          <Play className="w-6 h-6 ml-2 fill-current" />
        </Button>
      </div>
    </div>
  );
}
