import React from "react";
import { Award, Trophy, Flame, Gift, Lock } from "lucide-react";
import { LeaderboardUser } from "../types";

interface GamificationViewProps {
  leaderboard: LeaderboardUser[];
}

export const GamificationView: React.FC<GamificationViewProps> = ({ leaderboard }) => {
  return (
    <div className="space-y-6 text-left">
      <div className="bg-slate-955 text-white rounded-3xl border border-slate-800 p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-lg">
        <div className="absolute right-0 top-0 opacity-10 font-bold text-9xl font-display pointer-events-none text-indigo-500">
          XP
        </div>

        <div className="space-y-3 max-w-xl z-10">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-yellow-400 fill-current animate-bounce" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">Civic Impact Quotient (CIQ)</h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            You are registered as a local civic scout advocate. Verify active community postings to help build census credibility, and report nearby hazards to earn XP. High-ranking scouts unlock municipal rewards.
          </p>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Level 3 (Vigilant Scout)</span>
              <span className="text-yellow-400 font-bold">1,850 / 2,500 XP</span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-yellow-400" style={{ width: "74%" }}></div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center flex-shrink-0 z-10">
          <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-1 animate-pulse" />
          <p className="text-[10px] font-mono uppercase tracking-wide text-slate-400">Community Rank</p>
          <p className="text-2xl font-bold font-display text-white">#5</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/45 rounded-3xl border border-slate-800 shadow-lg p-5 space-y-4">
          <h3 className="text-xs font-bold font-display text-slate-400 uppercase tracking-widest flex items-center space-x-2">
            <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
            <span>District Leaderboard (Season 1)</span>
          </h3>

          <div className="space-y-2">
            {leaderboard.map((user) => (
              <div
                key={user.rank}
                className={`p-3 rounded-xl border flex justify-between items-center text-xs ${
                  user.name.startsWith("You")
                    ? "bg-indigo-950/60 text-indigo-200 border-indigo-900/50"
                    : "bg-slate-955/40 border-slate-850 text-slate-350"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="font-mono font-bold w-5">{user.rank}.</span>
                  <div>
                    <p className="font-bold text-slate-200">{user.name}</p>
                    <p className={`text-[10px] font-mono ${user.name.startsWith("You") ? "text-indigo-400" : "text-slate-500"}`}>
                      {user.badge}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-slate-200">{user.xp} XP</p>
                  <p className={`text-[10px] ${user.name.startsWith("You") ? "text-emerald-400" : "text-slate-550"}`}>
                    {user.resolvedCount} Issues Resolved
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/45 rounded-3xl border border-slate-800 shadow-lg p-5 space-y-4">
          <h3 className="text-xs font-bold font-display text-slate-400 uppercase tracking-widest flex items-center space-x-2">
            <Gift className="w-4 h-4 text-emerald-400" />
            <span>Citizen Rewards Locker</span>
          </h3>

          <p className="text-xs text-slate-450">Redeem hard-earned Civic XP for municipal tokens and carbon credits.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl flex flex-col justify-between h-28">
              <div>
                <h4 className="font-bold text-slate-200">1 Day Transit Pass</h4>
                <p className="text-[10px] text-slate-450 leading-normal">Unlimited rides on public bus & rail networks.</p>
              </div>
              <button className="w-full mt-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-bold transition">
                Redeem (1,000 XP)
              </button>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl flex flex-col justify-between h-28">
              <div>
                <h4 className="font-bold text-slate-200">Free Meter Parking</h4>
                <p className="text-[10px] text-slate-450 leading-normal">2 hour municipal on-street street credits.</p>
              </div>
              <button className="w-full mt-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-bold transition">
                Redeem (2,500 XP)
              </button>
            </div>

            <div className="p-3 bg-slate-955 border border-slate-850 rounded-xl flex flex-col justify-between h-28">
              <div>
                <h4 className="font-bold text-slate-200">Compost Voucher</h4>
                <p className="text-[10px] text-slate-450 leading-normal">1 bag of organic compost at Community Garden.</p>
              </div>
              <button className="w-full mt-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-bold transition">
                Redeem (1,500 XP)
              </button>
            </div>

            <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-xl flex flex-col justify-between h-28 opacity-60">
              <div>
                <h4 className="font-bold text-slate-455 flex items-center space-x-1">
                  <Lock className="w-3.5 h-3.5" /> <span>Coffee Credit</span>
                </h4>
                <p className="text-[10px] text-slate-500 leading-normal">1 free coffee at certified local merchants.</p>
              </div>
              <button disabled className="w-full mt-2 py-1 bg-slate-900 border border-slate-800 text-slate-600 rounded-lg text-[10px] font-semibold cursor-not-allowed">
                Unlock at Level 4
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
