"use client"

import { useEffect, useState } from "react"
import PlayerScoreTable from "@/components/player-score-table"
import PlayerDetailModal from "@/components/player-detail-modal"
interface Player {
  name : string,
  mp : number,
  win : number,
  draw : number,
  lose : number,
  pts : number,
  total_goals : number,
  profile : string,
  total_lost_goals : number,
  gd : number
}
export default function Home() {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null)
  const [playerList, setPlayerList] = useState<Player[]>([])
  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await fetch('https://tottemleague.mngallery.workers.dev/api/players/')
        const rawData = await response.json()

        // We map (loop) through the data to ensure it matches our Player interface
        const formattedPlayers: Player[] = rawData.map((item: any) => ({
          name: item.name || "Error",
          mp: Number(item.mp) || 0,
          win: Number(item.win) || 0,
          draw: Number(item.draw) || 0,
          lose: Number(item.lose) || 0,
          pts: Number(item.pts) || 0,
          total_goals: Number(item.total_goals) || 0, // handling potential field name differences
          profile: item.profile || "https://www.nicepng.com/png/detail/413-4138963_unknown-person-unknown-person-png.png",
          total_lost_goals : item.total_lost_goals || 0,
          gd : item.total_goals - item.total_lost_goals
        }))

        setPlayerList(formattedPlayers)
      } catch (err) {
        console.error("Failed to load players:", err)
      }
    }

    fetchPlayers()
  }, [])
const today = new Date();
const yyyy = today.getFullYear();
// getMonth() is 0-indexed, so add 1 and pad with '0'
const mm = String(today.getMonth() + 1).padStart(2, '0');
// getDate() returns the day of the month and pad with '0'
const dd = String(today.getDate()).padStart(2, '0'); 
const formattedDate = `${dd}-${mm}-${yyyy}`;
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">PLAYERS STANDINGS</h1>
          <p className="text-slate-400">Today is  {formattedDate}</p>
        </div>
        {playerList.length != 0 ? 
        <PlayerScoreTable players={playerList} onPlayerClick={setSelectedPlayer} />
          : <div></div>}
        {selectedPlayer && <PlayerDetailModal player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />}
      </div>
    </div>
  )
}
