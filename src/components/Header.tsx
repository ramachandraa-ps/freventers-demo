import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full h-[80px] backdrop-blur-[5px] flex items-center justify-between px-10 relative z-10 bg-[rgba(20,16,31,0.17)] max-md:h-16 max-md:px-5 max-md:py-0 max-sm:flex-col max-sm:h-auto max-sm:gap-[15px] max-sm:px-5 max-sm:py-[15px]">
      <div className="text-[#3E3483] text-2xl font-normal max-md:text-xl max-sm:text-lg" style={{ fontFamily: 'Lemon, cursive' }}>
        Ferventers
      </div>
      
      <nav className="flex items-center max-md:hidden">
        <button className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Search neural network
        </button>
        <button className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Prompts
        </button>
        <button className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Templates
        </button>
        <button className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Subscription
        </button>
        <button className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Gallery of works
        </button>
      </nav>
      
      <button className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer bg-[#3E3483] px-[18px] py-2 rounded-md max-md:text-xs max-md:px-3.5 max-md:py-1.5 max-sm:text-[11px] max-sm:h-8 max-sm:px-3 max-sm:py-[5px] hover:bg-[#3E3483]/90 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
        Start for free
      </button>
    </header>
  );
};

export default Header;
