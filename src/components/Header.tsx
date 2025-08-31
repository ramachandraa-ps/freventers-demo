import React from 'react';
import Link from 'next/link';

const Header: React.FC = () => {
  return (
    <header className="w-full h-[80px] backdrop-blur-[5px] flex items-center justify-between px-10 relative z-10 bg-[rgba(20,16,31,0.17)] max-md:h-16 max-md:px-5 max-md:py-0 max-sm:flex-col max-sm:h-auto max-sm:gap-[15px] max-sm:px-5 max-sm:py-[15px]">
      <Link href="/" className="text-[#3E3483] text-2xl font-normal max-md:text-xl max-sm:text-lg" style={{ fontFamily: 'Lemon, cursive' }}>
        Ferventers
      </Link>
      
      <nav className="flex items-center max-md:hidden">
        <Link href="/" className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Search neural network
        </Link>
        <Link href="/" className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Prompts
        </Link>
        <Link href="/" className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Templates
        </Link>
        <Link href="/" className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Subscription
        </Link>
        <Link href="/" className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer px-[18px] py-[5px] rounded-md hover:bg-white/10 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Gallery of works
        </Link>
      </nav>
      
      <Link href="/" className="h-10 gap-2.5 text-[white] text-sm font-semibold cursor-pointer bg-[#3E3483] px-[18px] py-2 rounded-md max-md:text-xs max-md:px-3.5 max-md:py-1.5 max-sm:text-[11px] max-sm:h-8 max-sm:px-3 max-sm:py-[5px] hover:bg-[#3E3483]/90 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
        Start for free
      </Link>
    </header>
  );
};

export default Header;
