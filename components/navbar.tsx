import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between p-6 bg-slate-1200 shadow-md">
      <div className="hidden md:block text-xl font-bold">TOTTENHAM LEAGUE</div>
      <img src={"https://yt3.googleusercontent.com/tTaDFj1_pVKMvfburc-9yBvPZ0i_jz58Dls60blgvz5F_qfAMoe-_DQaEuTDPYJFA687hIcSKA=s900-c-k-c0x00ffffff-no-rj"} className='w-12 rounded-full opacity-70'/>
      <div className="space-x-8 ">
        <Link href="/" className="hover:text-blue-600 transition-colors">
          Scoreboard
        </Link>
          <Link href="/matches" className="hover:text-blue-600 transition-colors">
          Matches
        </Link>
        
        <Link href="/mas" className="hover:text-blue-600 transition-colors">
          MAS
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;