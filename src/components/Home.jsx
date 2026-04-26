import { Link } from 'react-router-dom';
import { Smartphone, Apple } from 'lucide-react';

function Home() {
  return (
    <div 
      className="w-screen h-screen flex justify-center items-center text-white p-8"
      style={{
        background: `radial-gradient(circle at 15% 50%, rgba(121, 40, 202, 0.15), transparent 50%), radial-gradient(circle at 85% 30%, rgba(255, 0, 128, 0.15), transparent 50%), #09090b`
      }}
    >
      <div className="max-w-[900px] text-center">
        <h1 
          className="text-[3.8rem] font-extrabold mb-4 bg-clip-text text-transparent animate-fade-in-down tracking-[-0.03em]"
          style={{ backgroundImage: 'linear-gradient(135deg, #ff007a, #7928ca)' }}
        >
          Choose Your Style
        </h1>
        <p className="text-[1.25rem] text-[#a1a1aa] mb-16 font-normal animate-fade-in" style={{ animationFillMode: 'both', animationDelay: '0.3s' }}>
          Experience two premium calculator interfaces.
        </p>
        
        <div className="flex gap-8 justify-center flex-wrap">
          <Link 
            to="/ios" 
            className="group flex-1 min-w-[280px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] rounded-[32px] p-12 text-white no-underline transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] backdrop-blur-[20px] animate-fade-in-up hover:-translate-y-3 hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)] hover:shadow-[0_24px_48px_rgba(121,40,202,0.25)]"
            style={{ animationFillMode: 'both', animationDelay: '0.5s' }}
          >
            <div className="w-[80px] h-[80px] mx-auto mb-8 flex items-center justify-center rounded-[20px] bg-[rgba(255,255,255,0.05)] transition-all duration-300 group-hover:bg-[rgba(249,115,22,0.2)] group-hover:text-[#fb923c]">
              <Apple size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-[1.8rem] font-semibold mb-4">iOS Style</h2>
            <p className="text-[#94a3b8] leading-[1.6]">Classic, elegant, and instantly recognizable with circular buttons.</p>
          </Link>
          
          <Link 
            to="/android" 
            className="group flex-1 min-w-[280px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] rounded-[32px] p-12 text-white no-underline transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] backdrop-blur-[20px] animate-fade-in-up hover:-translate-y-3 hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)] hover:shadow-[0_24px_48px_rgba(121,40,202,0.25)]"
            style={{ animationFillMode: 'both', animationDelay: '0.5s' }}
          >
            <div className="w-[80px] h-[80px] mx-auto mb-8 flex items-center justify-center rounded-[20px] bg-[rgba(255,255,255,0.05)] transition-all duration-300 group-hover:bg-[rgba(52,211,153,0.2)] group-hover:text-[#34d399]">
              <Smartphone size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-[1.8rem] font-semibold mb-4">Android Style</h2>
            <p className="text-[#94a3b8] leading-[1.6]">Modern Material Design with refined spacing and functional aesthetic.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
