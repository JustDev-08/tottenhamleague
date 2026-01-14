import { useEffect, useState } from "react";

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
const MatchScoreCard = ({ match, player } : {match:Match, player:Player}) => {
  const isHome = match.home == player.name
  const [opponentProfile, setOpponentProfile] = useState("https://www.nicepng.com/png/detail/413-4138963_unknown-person-unknown-person-png.png")
  const score = match.score.split('-')
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        let response
        if (isHome){
         response = await fetch('https://tottemleague.mngallery.workers.dev/api/players/'+match.away)
        }else{
         response = await fetch('https://tottemleague.mngallery.workers.dev/api/players/'+match.home)
        }
        const rawData = await response.json()
        if (rawData[0].profile != "" || rawData[0].profile == null){
        setOpponentProfile(rawData[0].profile)
        }
      } catch (err) {
        console.error("Failed to load players:", err)
      }
    }

    fetchProfile()
  }, [])
  return (
    <div className="w-full max-w-xl bg-gray-800 border border-black-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow mt-2">
     {isHome ?  
     <div className="flex items-center justify-between p-6">
        {/* Team A */}
        <div className="flex flex-1 items-center justify-end gap-4">
          <span className="hidden sm:block text-m wrap-anywhere  text-white-800 text-right font-extrabold">{player.name}</span>
          <img src={player.profile} alt="" className="w-10 h-10 object-contain rounded-xl bg-white " />
        </div>

        {/* Score & VS Section */}
        <div className="flex flex-col items-center px-8">
          <div className="flex items-center gap-4">
            <span className="text-3xl font-black text-white-900 leading-none">{score[0]}</span>
            <span className="text-xs font-bold text-gray-300">VS</span>
            <span className="text-3xl font-black text-white-900 leading-none">{score[1]}</span>
          </div>
          <div className="mt-2 py-0.5 px-3 bg-gray-100 rounded-full text-[10px] font-bold text-gray-500 uppercase">
            Final Result
          </div>
        </div>

        {/* Team B */}
        <div className="flex flex-1 items-center  justify-start gap-4 ">
          <img src={opponentProfile} alt="" className="w-10 h-10 object-contain rounded-xl bg-white" />
          <span className="hidden sm:block text-sm text-white-800 wrap-anywhere text-left">{match.away}</span>
        </div>
      </div>
     :
      <div className="flex items-center justify-between p-6">
        {/* Team A */}
        <div className="flex flex-1 items-center justify-end gap-4">
          <span className="hidden sm:block text-sm wrap-anywhere text-white-800 text-right">{match.home}</span>
          <img src={opponentProfile} alt="" className="w-10 h-10 object-contain rounded-xl bg-white" />
        </div>

        {/* Score & VS Section */}
        <div className="flex flex-col items-center px-8">
          <div className="flex items-center gap-4">
            <span className="text-3xl font-black text-white-900 leading-none">{score[0]}</span>
            <span className="text-xs font-bold text-gray-300">VS</span>
            <span className="text-3xl font-black text-white-900 leading-none">{score[1]}</span>
          </div>
          <div className="mt-2 py-0.5 px-3 bg-gray-100 rounded-full text-[10px] font-bold text-gray-500 uppercase">
            Final Result
          </div>
        </div>

        {/* Team B */}
        <div className="flex flex-1 items-center justify-start gap-4">
          <img src={player.profile} alt="" className="w-10 h-10 object-contain rounded-xl bg-white" />
          <span className="hidden sm:block  text-m wrap-anywhere font-extrabold text-white-800 text-left ">{player.name}</span>
        </div>
      </div>
}
    </div>
    
  );
};

export default MatchScoreCard