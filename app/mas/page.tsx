"use client";

import React, { useState, useRef, useEffect } from 'react';
import ReactCrop, { type Crop, centerCrop, makeAspectCrop, PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { getCroppedImg } from '@/lib/cropUtills';
import { processImageAction } from '@/app/action';
import { useRouter } from 'next/navigation'; // Use 'next/router' for Pages Router

// --- CONFIGURATION ---
const STAT_NAMES = [
  "Possession", "Shots", "Shots on Target", "Fouls", 
  "Offsides", "Corner Kicks", "Free Kicks", "Passes", 
  "Successful Passes", "Crosses", "Interceptions", "Tackles", "Saves"
];

interface Stat {
  name: string;
  left: string | number;
  right: string | number;
}

interface ScoreData {
  score: { left: number; right: number }[];
  stats: Stat[];
  teams: { left: string; right: string };
  homeSide: 'left' | 'right';
}

interface SendData{
  home : string ,
  away : string,
  shots : string,
  shots_on_target : string,
  fouls : string,
  offsides : string,
  corner_kicks : string,
  freekicks : string,
  passes : string,
  successful_passes : string, 
  crosses : string,
  interceptions : string,
  tackles : string,
  saves : string,
  possession : string,
  score : string
}

const DEFAULT_DATA: ScoreData = {
  score: [{ left: 0, right: 0 }],
  stats: STAT_NAMES.map(name => ({ name, left: 0, right: 0 })),
  teams: { left: 'Loading...', right: 'Loading...' },
  homeSide: 'left'
};

// --- SUB-COMPONENT: COMPARISON FORM ---
function ComparisonForm({ data, players, onUpdate, onSubmit }: { data: ScoreData, players: string[], onUpdate: (newData: ScoreData) => void , onSubmit: ()=>void}) {
  
  const handleTeamChange = (side: 'left' | 'right', value: string) => {
    onUpdate({ ...data, teams: { ...data.teams, [side]: value } });
  };

  const handleToggleHome = () => {
    onUpdate({ ...data, homeSide: data.homeSide === 'left' ? 'right' : 'left' });
  };

  const handleStatChange = (index: number, side: 'left' | 'right', value: string) => {
    const updatedStats = [...data.stats];
    updatedStats[index] = { ...updatedStats[index], [side]: value };
    onUpdate({ ...data, stats: updatedStats });
  };

  const handleScoreChange = (side: 'left' | 'right', value: string) => {
    const updatedScore = [...data.score];
    updatedScore[0] = { ...updatedScore[0], [side]: parseInt(value) || 0 };
    onUpdate({ ...data, score: updatedScore });
  };

  return (
    <div className="mt-10 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-4xl mx-auto px-4">
      <div className="text-center">
        <h2 className="text-2xl font-black text-slate-300 uppercase tracking-widest">Match Statistics</h2>
        <p className="text-slate-400 text-sm italic">Select players and verify match data</p>
      </div>

      {/* Main Scoreboard */}
      <div className="bg-slate-900 rounded-[2.5rem] p-6 md:p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r " />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          
          {/* Left Player Side */}
          <div className="flex-1 w-full space-y-4">
            <div className="flex flex-col px-2">
               <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Left Player</span>
               <span className={`text-xs font-bold uppercase ${data.homeSide === 'left' ? 'text-indigo-400' : 'text-slate-400'}`}>
                 {data.homeSide === 'left' ? '🏠 Home' : '✈️ Away'}
               </span>
            </div>
            <select 
              value={data.teams.left}
              onChange={(e) => handleTeamChange('left', e.target.value)}
              className="w-full bg-slate-800 border-none rounded-2xl p-4 text-sm font-bold text-white outline-none focus:ring-2 focus:ring-indigo-500 appearance-none cursor-pointer"
            >
              {players.length > 0 ? players.map(p => <option key={p} value={p}>{p}</option>) : <option>Loading Players...</option>}
            </select>
            <input 
              type="number" 
              value={data.score[0].left}
              onChange={(e) => handleScoreChange('left', e.target.value)}
              className="block w-full bg-transparent text-6xl font-black text-center outline-none border-b border-transparent focus:border-indigo-500 transition"
            />
          </div>

          {/* Swap Toggle */}
          <div className="flex flex-col items-center gap-2">
            <div className="text-2xl font-bold text-slate-100 hidden md:block italic">VS</div>
            <button onClick={handleToggleHome} type="button" className="bg-slate-800 hover:bg-slate-700 p-3 rounded-full border border-slate-700 transition-all active:scale-90 group">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400 group-hover:rotate-180 transition-all duration-500">
                <path d="m7 21-4-4 4-4"/><path d="M3 17h18"/><path d="m17 3 4 4-4 4"/><path d="M21 7H3"/>
              </svg>
            </button>
          </div>

          {/* Right Player Side */}
          <div className="flex-1 w-full space-y-4">
            <div className="flex flex-col px-2 text-right">
               <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Right Player</span>
               <span className={`text-xs font-bold uppercase ${data.homeSide === 'right' ? 'text-indigo-400' : 'text-slate-400'}`}>
                 {data.homeSide === 'right' ? '🏠 Home' : '✈️ Away'}
               </span>
            </div>
            <select 
              value={data.teams.right}
              onChange={(e) => handleTeamChange('right', e.target.value)}
              className="w-full bg-slate-800 border-none rounded-2xl p-4 text-sm font-bold text-white outline-none focus:ring-2 focus:ring-indigo-500 appearance-none cursor-pointer text-right"
            >
              {players.length > 0 ? players.map(p => <option key={p} value={p}>{p}</option>) : <option>Loading Players...</option>}
            </select>
            <input 
              type="number" 
              value={data.score[0].right}
              onChange={(e) => handleScoreChange('right', e.target.value)}
              className="block w-full bg-transparent text-6xl font-black text-center outline-none border-b border-transparent focus:border-indigo-500 transition"
            />
          </div>
        </div>
      </div>

      {/* Stats List */}
      <div className="grid gap-3">
        {data.stats.map((stat, idx) => (
          <div key={idx} className="grid grid-cols-7 gap-2 md:gap-4 items-center bg-slate-900 p-3 md:p-4 rounded-2xl border border-slate-600 shadow-sm">
            <input className="col-span-2 bg-slate-300 border-none rounded-xl p-3 text-center text-lg font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500" value={stat.left} onChange={(e) => handleStatChange(idx, 'left', e.target.value)} />
            <div className="col-span-3 text-center text-[10px] md:text-xs font-black text-slate-400 uppercase leading-tight">{stat.name}</div>
            <input className="col-span-2 bg-slate-300 border-none rounded-xl p-3 text-center text-lg font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500" value={stat.right} onChange={(e) => handleStatChange(idx, 'right', e.target.value)} />
          </div>
        ))}
      </div>
      
      <button className="w-full py-6 bg-slate-800 text-white rounded-[2rem] font-black text-xl hover:bg-slate-700 transition shadow-xlactive:scale-[0.98]" onClick={onSubmit}>SAVE MATCH RECORD</button>
    </div>
  );
}

// --- MAIN PAGE ---
export default function ResizableCropPage() {
  const [imgSrc, setImgSrc] = useState('');
  const imgRef = useRef<HTMLImageElement>(null);
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [loading, setLoading] = useState(false);
  const [players, setPlayers] = useState<string[]>([]);
  const [matchData, setMatchData] = useState<ScoreData>(DEFAULT_DATA);
  const router = useRouter()
  // FETCH PLAYERS ON MOUNT
  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await fetch('https://tottemleague.mngallery.workers.dev/api/players');
        const data = await res.json();
        console.log(data)
        const names = data.map((p: any) => p.name);
        setPlayers(names);
        // Set default teams once players are loaded
        setMatchData(prev => ({
          ...prev,
          teams: { left: names[0] || 'Player 1', right: names[1] || 'Player 2' }
        }));
      } catch (err) {
        console.error("Failed to fetch players", err);
      }
    };
    fetchPlayers();
  }, []);

  function onSelectFile(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        setImgSrc(reader.result?.toString() || '');
        setMatchData(prev => ({ ...DEFAULT_DATA, teams: prev.teams }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  }

  function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    const { width, height } = e.currentTarget;
    setCrop(centerCrop(makeAspectCrop({ unit: '%', width: 80 }, 16 / 9, width, height), width, height));
  }

  const handleDone = async () => {
    if (!completedCrop || !imgRef.current) return;
    setLoading(true);
    try {
      const croppedBase64 = await getCroppedImg(imgRef.current, completedCrop);
      const response = await processImageAction(croppedBase64);
      const cleanJson = response.text.replace(/```json|```/g, "").trim();
      const parsed: ScoreData = JSON.parse(cleanJson);
      
      const mergedStats = DEFAULT_DATA.stats.map(defaultStat => {
        const found = parsed.stats.find(s => s.name.toLowerCase() === defaultStat.name.toLowerCase());
        return found ? found : defaultStat;
      });

      setMatchData(prev => ({
        ...prev,
        score: parsed.score || DEFAULT_DATA.score,
        stats: mergedStats
      }));
      
      window.scrollTo({ top: 800, behavior: 'smooth' });
    } catch (err) {
      alert("Extraction failed. You can still enter data manually.");
    } finally {
      setLoading(false);
    }
  };

  const submitHandler = async () => {
    const confirmed = window.confirm("Are you sure you want to save");
    if (confirmed) {
     let home:string,away:string, score:string
     if (matchData.homeSide == 'left') {
      home = matchData.teams.left 
      away = matchData.teams.right 
      score =  `${matchData.score[0].left}-${matchData.score[0].right}` 
     }else {
      home = matchData.teams.right
      away = matchData.teams.left
      score =  `${matchData.score[0].right}-${matchData.score[0].left}` 
     }
     let send_data:SendData = {
      home : home,
      away : away,
      score : score
     } 
     if (matchData.homeSide == 'left') {
     matchData.stats.forEach((v,e) => {
      switch(v.name){
        case "Possession" :
          send_data.possession = `${v.left}-${v.right}` 
        case "Shots" :
          send_data.shots = `${v.left}-${v.right}` 
        case "Shots on Target" :
          send_data.shots_on_target = `${v.left}-${v.right}` 
        case "Fouls" :
          send_data.fouls = `${v.left}-${v.right}` 
        case "Offsides" :
          send_data.offsides = `${v.left}-${v.right}` 
        case "Corner Kicks" :
          send_data.corner_kicks = `${v.left}-${v.right}` 
        case "Free Kicks" :
          send_data.freekicks = `${v.left}-${v.right}` 
        case "Passes" :
          send_data.passes = `${v.left}-${v.right}` 
        case "Successful Passes" :
          send_data.successful_passes = `${v.left}-${v.right}` 
        case "Crosses" :
          send_data.crosses = `${v.left}-${v.right}` 
        case "Interceptions" :
          send_data.interceptions = `${v.left}-${v.right}` 
        case "Tackles" :
          send_data.tackles = `${v.left}-${v.right}` 
        case "Saves" :
          send_data.saves = `${v.left}-${v.right}` 
      }
     })
    }else{
           matchData.stats.forEach((v,e) => {
      switch(v.name){
        case "Possession" :
          send_data.possession = `${v.right}-${v.left}` 
        case "Shots" :
          send_data.shots =  `${v.right}-${v.left}` 
        case "Shots on Target" :
          send_data.shots_on_target = `${v.right}-${v.left}` 
        case "Fouls" :
          send_data.fouls =  `${v.right}-${v.left}` 
        case "Offsides" :
          send_data.offsides =  `${v.right}-${v.left}` 
        case "Corner Kicks" :
          send_data.corner_kicks =  `${v.right}-${v.left}` 
        case "Free Kicks" :
          send_data.freekicks =  `${v.right}-${v.left}` 
        case "Passes" :
          send_data.passes =  `${v.right}-${v.left}` 
        case "Successful Passes" :
          send_data.successful_passes =  `${v.right}-${v.left}` 
        case "Crosses" :
          send_data.crosses =  `${v.right}-${v.left}` 
        case "Interceptions" :
          send_data.interceptions =  `${v.right}-${v.left}` 
        case "Tackles" :
          send_data.tackles =  `${v.right}-${v.left}` 
        case "Saves" :
          send_data.saves =  `${v.right}-${v.left}` 
      }
     })
    }
    console.log(JSON.stringify(send_data))
    try {
    const response = await fetch("https://tottemleague.mngallery.workers.dev/api/addmatch", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(send_data),
    });

    if (response.ok) {
      alert("Match added successfully!");
      router.push('/')
    } else {
      alert(response.text());
    }
  } catch (error) {
    alert("Network error:");
    console.log(error)
  }
   
    } else {
      // Logic for "Cancel"
      console.log("Action cancelled");
    }
  };

  return (
    <div className="w-full mx-auto p-4 md:p-10 min-h-screen bg-gradient-to-b from-background to-slate-950 text-white">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 px-4">
          <h1 className="text-3xl font-black  tracking-tighter uppercase">Match Adding System (MAS)</h1>
          <p className="text-slate-400 text-base mt-2">Crop only the middle of screen contains score and stats. It take 15-30 seccond time processs.</p>
        </header>

        {!imgSrc ? (
          <div className="mx-4 flex flex-col items-center justify-center rounded-[3rem] h-96 border-4 border-dashed border-slate-900 hover:border-slate-800 transition-colors">
            <p className='text-slate-400 font-bold uppercase text-xs mb-6 tracking-widest'>Select match screenshot</p>
            <input type="file" accept="image/*" onChange={onSelectFile} className="bg-slate-700 hover:bg-slate-600 transition-colors p-6 rounded-3xl w-72 text-center font-bold text-white cursor-pointer" />
          </div>
        ) : (
          <div className="space-y-12 w-full">
            <div className="bg-slate-900 p-4 md:p-8 rounded-[3rem] shadow-2xl border  w-full">
              <div className="bg-slate-900 rounded-[2rem] overflow-hidden flex justify-center p-2 ring-4 md:ring-8 ring-slate-600 shadow-inner">
                <ReactCrop crop={crop} onChange={(c) => setCrop(c)} onComplete={(c) => setCompletedCrop(c)} className="w-full max-h-[75vh]">
                  <img ref={imgRef} alt="Stats" src={imgSrc} onLoad={onImageLoad} className="w-full h-auto block" style={{ touchAction: 'none' }} />
                </ReactCrop> 
              </div>
              <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <button onClick={() => setImgSrc('')} className="text-slate-400  font-black text-[13px] tracking-widest uppercase hover:text-red-500 transition-colors">Change Image</button>
                <button onClick={handleDone} disabled={loading} className="w-full md:w-auto bg-slate-700 text-white px-14 py-5 rounded-[2rem] font-black text-lg shadow-xl disabled:opacity-50 active:scale-95 transition-all flex items-center justify-center gap-3">
                  {loading && <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  {loading ? "SCANNING..." : "EXTRACT DATA"}
                </button>
              </div>
            </div>

            <div className="pb-20">
              <ComparisonForm data={matchData} players={players} onUpdate={setMatchData} onSubmit={submitHandler} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}