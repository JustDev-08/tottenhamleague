"use client"

import { X } from "lucide-react"
import { useEffect, useState } from "react"
import MatchScoreCard from "./ mathscorecard"

interface Player {
  name : string,
  mp : Number,
  win : Number,
  draw : Number,
  lose : Number,
  pts : Number,
  total_goals : Number,
  profile : string
}
interface Props {
  player: Player
  onClose: () => void
}

interface Match {
  id : string,
  score : string,
  away : string,
  home : string,
  shot : string,
  shots_on_target : string,
  fouls : string,
  offsides : string,
  corner_kicks : string,
  possession : string,
  saves : string,
  interceptions : string,
  successful_passes : string
}
export default function PlayerDetailModal({ player, onClose }: Props) {
   const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true)
        const res = await fetch(`https://tottemleague.mngallery.workers.dev/api/matches/${player.name}`)
        if (!res.ok) throw new Error("Failed to load matches")
        const data = await res.json()
        
        const fomated_data:Match[] = data.map((e:any)=> ({
          id : e.id,
          score : e.score || "0-0",
          away : e.away || "",
          home : e.home || "",
          shot : e.shot || "",
          shot_on_target : e['shots-on-target'] || "",
          fouls : e.fouls || "",
          offsides : e.offsides || "",
          corner_kicks : e['corner-kicks'] || "",
          possession : e.possession || "",
          saves : e.saves || "",
          interceptions : e.interceptions || "",
          successful_passes : e['successful-passes'] || ""
          
        }))
        console.log(fomated_data)
        setMatches(fomated_data.reverse())
      } catch (err) {
        setError("Unable to load match history")
      } finally {
        setLoading(false)
      }
    }

    fetchMatches()
  }, [player.name])
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 z-50">
      <div className="bg-slate-900 rounded-lg border border-slate-700 max-w-3xl w-full shadow-2xl animate-in fade-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between p-6 border-b border-slate-700">
          <div>
            <h2 className="text-2xl font-bold text-white">{player.name}</h2>
         
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div> 
        <div className="w-full flex mt-5 justify-center">
          {player.profile != "" ? 
          <img className="w-50 h-50 rounded-2xl" src={player.profile.toString()}/>
          : <img className="w-50 h-50 rounded-2xl" src={"https://www.nicepng.com/png/detail/413-4138963_unknown-person-unknown-person-png.png"}/>
          }
        </div>
        <div className="p-6 space-y-6">
          {/* Primary stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 rounded-lg p-4 border border-cyan-700/30">
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Points</p>
              <p className="text-3xl font-bold text-cyan-400">{player.pts.toString()}</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 rounded-lg p-4 border border-cyan-700/30">
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Goals</p>
              <p className="text-3xl font-bold text-cyan-400">{player.total_goals.toString()}</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 rounded-lg p-4 border border-cyan-700/30">
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Win</p>
              <p className="text-3xl font-bold text-cyan-400">{player.win.toString()}</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 rounded-lg p-4 border border-cyan-700/30">
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Match play</p>
              <p className="text-3xl font-bold text-cyan-400">{player.mp.toString()}</p>
            </div>
          </div>

          {/* Shooting stats */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Performace</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-400 text-sm">W/D/L</span>
                  <span className="font-semibold text-white">{player.win.toString() + "/" + player.draw.toString() + "/" + player.lose.toString()}</span>
                </div>
               
              </div>
             
            </div>
          </div>

          {/* Info */}
          <div className="pt-4 border-t border-slate-700">
            <p className="text-slate-400 text-sm">
              <span className="font-semibold text-white">Matches played</span> • 
            </p>
            {
              matches.map((match, index) => (
                <div key={index} className="flex justify-center">
                <MatchScoreCard match={match} player={player}/>
                </div>
              ))
            }
          </div>
        </div>

        <div className="p-6 border-t border-slate-700 shrink-0">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

