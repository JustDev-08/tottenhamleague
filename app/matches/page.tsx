'use client'
import MatchCard from "@/components/matchcard";
import { useEffect, useState } from "react";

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
export default function MatchesLog() {
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  useEffect(() => { 
    const fetchMatches = async () => {
      try {
        setLoading(true)
        const res = await fetch(`https://tottemleague.mngallery.workers.dev/api/matches`)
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
      } finally {
        setLoading(false)
      }
    }

    fetchMatches()
  }, []);
return (
    <div className="w-full mx-auto p-4 md:p-10 min-h-screen bg-gradient-to-b from-background to-slate-950 text-white">
      <div className="w-full mx-auto items-center">
        <header className="mb-10 px-4">
          <h1 className="text-3xl font-black  tracking-tighter uppercase">Matches list</h1>
          <p className="text-slate-400 text-base mt-2">List of all matches, from up to bottom as date</p>
        </header>
        {matches.map((v,e) => (
            <MatchCard match={v} key={e}/>
        ))} 
      </div>
    </div>
  );
}
