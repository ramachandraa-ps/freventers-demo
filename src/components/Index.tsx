import React from 'react';
import Header from '@/components/Header';
import HeroContent from '@/components/HeroContent';
import SearchForm from '@/components/SearchForm';
import MarqueeSection from '@/components/MarqueeSection';
import Footer from '@/components/Footer';

const Index: React.FC = () => {
  return (
    <main className="w-screen min-h-screen relative overflow-hidden bg-[#0C0C0D] flex flex-col">
      {/* Header positioned at the top */}
      <div className="w-full px-5 pt-4 max-md:px-[15px] max-md:pt-2 max-sm:px-2.5 max-sm:pt-1">
        <Header />
      </div>
      
      {/* Main content area - full screen */}
      <div className="flex-1 flex flex-col items-center justify-center relative px-5 py-10 max-md:px-[15px] max-md:py-5 max-sm:px-2.5 max-sm:py-[15px]">
        <HeroContent />
        <SearchForm />
      </div>
      
      {/* Footer sections - full width */}
      <div className="w-full">
        <MarqueeSection />
        <Footer />
      </div>
    </main>
  );
};

export default Index;
