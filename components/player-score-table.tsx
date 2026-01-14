"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown } from "lucide-react"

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

interface Props {
  players: Player[]
  onPlayerClick: (player: Player) => void
}

type SortKey = "name" | "mp" | "pts" | "win" | "draw" | "lose" | "gd"

export default function PlayerScoreTable({ players, onPlayerClick }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("pts")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const sortedPlayers = [...players].sort((a, b) => {
    const aVal = a[sortKey]
    const bVal = b[sortKey]

    if (typeof aVal === "string") {
      return sortOrder === "asc" ? String(aVal).localeCompare(String(bVal)) : String(bVal).localeCompare(String(aVal))
    }

    return sortOrder === "asc" ? Number(aVal) - Number(bVal) : Number(bVal) - Number(aVal)
  })

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortKey(key)
      setSortOrder("desc")
    }
  }

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) {
      return <div className="w-4 h-4" />
    }
    return sortOrder === "asc" ? (
      <ChevronUp className="w-4 h-4 text-cyan-400" />
    ) : (
      <ChevronDown className="w-4 h-4 text-cyan-400" />
    )
  }

  return (
    <div className="bg-slate-900/50 rounded-lg border border-slate-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700/50 bg-slate-800/30">
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort("name")}
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-300">Player</span>
                  <SortIcon column="name" />
                </button>
              </th>
              <th className="px-6 py-4 text-left">
                  <button
                  onClick={() => handleSort("mp")}
                  className="flex items-center justify-end gap-2 ml-auto hover:text-cyan-400 transition-colors"
                >
                <span className="text-sm font-semibold text-slate-300">MP</span>
                  <SortIcon column="mp" />
                </button> 
              </th>
              <th className="px-6 py-4 text-right">
                <button
                  onClick={() => handleSort("win")}
                  className="flex items-center justify-end gap-2 ml-auto hover:text-cyan-400 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-300">WIN</span>
                  <SortIcon column="win" />
                </button>
              </th>
              <th className="px-6 py-4 text-right">
                <button
                  onClick={() => handleSort("draw")}
                  className="flex items-center justify-end gap-2 ml-auto hover:text-cyan-400 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-300">DRAW</span>
                  <SortIcon column="draw" />
                </button>
              </th>
              <th className="px-6 py-4 text-right">
                <button
                  onClick={() => handleSort("lose")}
                  className="flex items-center justify-end gap-2 ml-auto hover:text-cyan-400 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-300">LOSE</span>
                  <SortIcon column="lose" />
                </button>
              </th>
          <th className="px-6 py-4 text-right">
                <button
                  onClick={() => handleSort("gd")}
                  className="flex items-center justify-end gap-2 ml-auto hover:text-cyan-400 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-300">GD</span>
                  <SortIcon column="gd" />
                </button>
              </th>
               <th className="px-6 py-4 text-right">
                <button
                  onClick={() => handleSort("pts")}
                  className="flex items-center justify-end gap-2 ml-auto hover:text-cyan-400 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-300">PTS</span>
                  <SortIcon column="pts" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedPlayers.map((player, index) => (
              <tr
                key={index}
                onClick={() => onPlayerClick(player)}
                className="border-b border-slate-700/30 hover:bg-slate-800/50 transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-semibold text-sm group-hover:scale-110 transition-transform">
                      {index + 1}
                    </div>
                    <span className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {player.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="text-slate-300 text-sm">{player.mp.toString()}</span>
                </td>
               <td className="px-6 py-4 text-center">
                  <span className="text-slate-300">{player.win.toString()}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="text-slate-300">{player.draw.toString()}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="text-slate-300">{player.lose.toString()}</span>
                </td>
              <td className="px-6 py-4 text-center">
                  <span className="text-slate-300">{(player.gd) >= 0 ? "+" : "-"} {Math.abs(player.gd).toString()}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="text-slate-300 font-semibold text-white">{player.pts.toString()}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
