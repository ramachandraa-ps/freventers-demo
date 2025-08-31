import React from 'react';

const MarqueeSection: React.FC = () => {
  const platforms = [
    { 
      name: 'ChatGPT', 
      icon: (
        <img 
          src="assets/chatgpt.png" 
          alt="ChatGPT" 
          className="w-12 h-12 object-contain"
        />
      )
    },
    { 
      name: 'Perplexity', 
      icon: (
        <svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
          <path d="M11.47 4.91187L22.86 15.4059V4.93587H25.078V15.4539L36.518 4.91187V16.8779H41.216V34.1359H36.532V44.7899L25.078 34.7259V44.9059H22.858V34.8919L11.484 44.9119V34.1359H6.78601V16.8759H11.47V4.91187ZM21.19 19.0679H9.00001V31.9459H11.48V27.8839L21.19 19.0679ZM13.7 28.8559V40.0259L22.86 31.9579V20.5319L13.7 28.8559ZM25.14 31.8499L34.316 39.9099V34.1359H34.304V28.8439L25.14 20.5239V31.8499ZM36.532 31.9459H39V19.0659H26.906L36.534 27.7919L36.532 31.9459ZM34.302 16.8779V9.94987L26.782 16.8779H34.302ZM21.206 16.8779L13.686 9.94987V16.8779H21.206Z" fill="url(#paint0_linear_perplexity)"/>
          <defs>
            <linearGradient id="paint0_linear_perplexity" x1="10.9996" y1="34.6521" x2="38.1463" y2="33.2088" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3E3483" stopOpacity="0.8"/>
              <stop offset="0.469783" stopColor="#A99CFF" stopOpacity="0.6"/>
              <stop offset="1" stopColor="#3E3483" stopOpacity="0.8"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    { 
      name: 'Claude', 
      icon: (
        <svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
          <path d="M11.84 31.5119L19.72 27.1119L19.84 26.7119L19.72 26.5119H19.32L18 26.4319L13.52 26.3119L9.6 26.1119L5.8 25.9119L4.84 25.7119L4 24.5119L4.08 23.9119L4.88 23.3919L6.04 23.4719L8.56 23.6719L12.36 23.9119L15.12 24.0719L19.2 24.5519H19.84L19.92 24.2719L19.72 24.1119L19.56 23.9519L15.6 21.3119L11.36 18.5119L9.12 16.8719L7.92 16.0719L7.32 15.2719L7.08 13.5919L8.16 12.3919L9.64 12.5119L10 12.5919L11.48 13.7519L14.68 16.1919L18.8 19.3119L19.4 19.7919L19.64 19.6319L19.68 19.5119L19.4 19.0719L17.2 14.9119L14.8 10.7519L13.72 9.03187L13.44 7.99187C13.32 7.59187 13.28 7.19187 13.28 6.79187L14.48 5.11187L15.2 4.91187L16.88 5.15187L17.52 5.71187L18.56 8.11187L20.2 11.8319L22.8 16.8719L23.6 18.3919L24 19.7519L24.12 20.1519H24.4V19.9519L24.6 17.0719L25 13.5919L25.4 9.11187L25.52 7.83187L26.16 6.31187L27.36 5.51187L28.4 5.95187L29.2 7.11187L29.08 7.83187L28.64 10.9119L27.6 15.7519L27 19.0319H27.36L27.76 18.5919L29.4 16.4319L32.16 12.9919L33.36 11.5919L34.8 10.1119L35.72 9.39186H37.44L38.68 11.2719L38.12 13.2319L36.36 15.4719L34.88 17.3519L32.76 20.1919L31.48 22.4719L31.6 22.6319H31.88L36.68 21.5919L39.24 21.1519L42.28 20.6319L43.68 21.2719L43.84 21.9119L43.28 23.2719L40 24.0719L36.16 24.8719L30.44 26.1919L30.36 26.2319L30.44 26.3519L33 26.5919L34.12 26.6719H36.84L41.88 27.0719L43.2 27.8719L43.96 28.9519L43.84 29.7519L41.8 30.7919L39.08 30.1519L32.68 28.6319L30.52 28.1119H30.2V28.2719L32.04 30.0719L35.36 33.0719L39.6 36.9519L39.8 37.9119L39.28 38.7119L38.72 38.6319L35.04 35.8319L33.6 34.6319L30.4 31.9119H30.2V32.1919L30.92 33.2719L34.84 39.1519L35.04 40.9519L34.76 41.5119L33.72 41.9119L32.64 41.6719L30.32 38.4719L27.92 34.8719L26.04 31.5919L25.84 31.7519L24.68 43.8319L24.16 44.4319L22.96 44.9119L21.96 44.1119L21.4 42.9119L21.96 40.4319L22.6 37.2319L23.12 34.6719L23.6 31.5119L23.88 30.4719V30.3919H23.6L21.2 33.7119L17.6 38.6319L14.72 41.6719L14.04 41.9519L12.84 41.3519L12.96 40.2319L13.6 39.3119L17.6 34.1919L20 31.0319L21.6 29.1919L21.56 28.9919H21.44L10.88 35.8719L9 36.1119L8.2 35.3119L8.28 34.1119L8.68 33.7119L11.88 31.5119H11.84Z" fill="url(#paint0_linear_claude)"/>
          <defs>
            <linearGradient id="paint0_linear_claude" x1="8.89036" y1="34.6521" x2="40.3665" y2="32.7099" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3E3483" stopOpacity="0.8"/>
              <stop offset="0.469783" stopColor="#A99CFF" stopOpacity="0.6"/>
              <stop offset="1" stopColor="#3E3483" stopOpacity="0.8"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    { 
      name: 'DeepSeek', 
      icon: (
        <svg width="48" height="49" viewBox="0 0 48 49" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
          <path d="M41.45 13.2439C40.7832 13.2477 40.1243 13.3894 39.5148 13.6599C38.9053 13.9304 38.3583 14.324 37.908 14.8159C37.476 12.7699 36.19 12.1679 34.722 11.4859C33.792 11.0539 33.404 10.0939 33.278 9.39986C33.23 9.13386 33.012 8.91986 32.742 8.91986C32.474 8.91986 32.218 9.02986 32.09 9.26586C31.81 9.76586 31.382 10.8659 31.344 12.8859C31.286 15.8919 33.764 18.2099 35.012 18.9919C34.884 19.7319 34.432 20.8759 34.222 21.3559C32.8015 20.8331 31.5213 19.9883 30.482 18.8879C28.566 16.8019 27.006 15.3259 24.97 13.8819C22.934 12.4379 24.296 10.7159 25.15 10.3059C26.004 9.89586 25.356 9.47586 23.226 9.54786C21.52 9.60586 19.092 10.6079 18.092 11.1019C17.072 10.7779 14.948 10.7139 14.016 10.7219C4.85 10.7219 2 18.8719 2 22.9119C2 35.0839 11.746 40.9119 18.746 40.9119C26.662 40.9119 29.436 37.6839 29.436 37.6839C29.764 37.8859 30.956 38.3159 33.112 38.4079C35.81 38.5219 36.814 37.7599 36.892 37.1739C36.97 36.5879 36.534 36.3739 36.152 36.1939C35.772 36.0159 35.172 35.6739 34.042 35.3039C33.136 35.0099 32.728 34.6879 32.638 34.5639C38.098 29.6199 39.098 22.6939 38.944 19.7499C43.168 19.5859 44.83 16.7739 45.378 15.3499C45.938 13.8979 46.286 11.9179 45.706 11.4699C45.242 11.1099 44.854 11.5419 44.718 11.8039C43.974 12.5959 43.43 13.2419 41.448 13.2419" stroke="url(#paint0_linear_deepseek_footer)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M24 22.0478C24 22.0478 25.752 21.5078 27.29 22.5578C29.372 23.9778 30 25.9098 30 25.9098M27 33.9098C27 33.9098 24.918 32.8958 21.792 28.8318C18.036 23.9518 14.498 18.6838 7.05799 20.4058C7.05799 20.4058 6.99999 30.9058 17 33.9098" stroke="url(#paint1_linear_deepseek_footer)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <defs>
            <linearGradient id="paint0_linear_deepseek_footer" x1="7.3854" y1="32.7061" x2="41.9304" y2="29.7712" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3E3483" stopOpacity="0.8"/>
              <stop offset="0.469783" stopColor="#A99CFF" stopOpacity="0.6"/>
              <stop offset="1" stopColor="#3E3483" stopOpacity="0.8"/>
            </linearGradient>
            <linearGradient id="paint1_linear_deepseek_footer" x1="9.86566" y1="30.3606" x2="27.8174" y2="28.5222" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3E3483" stopOpacity="0.8"/>
              <stop offset="0.469783" stopColor="#A99CFF" stopOpacity="0.6"/>
              <stop offset="1" stopColor="#3E3483" stopOpacity="0.8"/>
            </linearGradient>
          </defs>
        </svg>
      )
    }
  ];

  return (
    <section className="flex w-full justify-center items-center shadow-[0_12px_60px_0_rgba(0,0,0,0.08)] relative bg-[#14101F] mt-auto px-0 py-6 max-md:py-5 max-sm:py-[15px]">
      <div className="flex w-full h-[60px] items-center relative overflow-hidden">
        <div className="flex items-center gap-60 animate-[marquee-bidirectional_12s_linear_infinite] max-md:gap-[120px] max-sm:gap-20">
          {/* First set of platforms */}
          {platforms.map((platform, index) => (
            <div key={`first-${index}`} className="flex items-center gap-1 whitespace-nowrap">
              {platform.icon && <div>{platform.icon}</div>}
              <div className="text-center text-[40px] font-semibold tracking-[0.8px] bg-gradient-to-r from-[#3E3483] via-[#A99CFF] to-[#3E3483] bg-clip-text text-transparent max-md:text-[28px] max-sm:text-xl">
                {platform.name}
              </div>
            </div>
          ))}
          
          {/* Duplicate set for seamless loop */}
          {platforms.map((platform, index) => (
            <div key={`second-${index}`} className="flex items-center gap-1 whitespace-nowrap">
              {platform.icon && <div>{platform.icon}</div>}
              <div className="text-center text-[40px] font-semibold tracking-[0.8px] bg-gradient-to-r from-[#3E3483] via-[#A99CFF] to-[#3E3483] bg-clip-text text-transparent max-md:text-[28px] max-sm:text-xl">
                {platform.name}
              </div>
            </div>
          ))}
        </div>
        
        {/* Blur gradients for fade effect */}
        <div className="absolute top-0 left-[-12px] w-[60px] h-[88px] bg-[#10111A] blur-[7.5px] pointer-events-none" />
        <div className="absolute top-0 right-[-12px] w-[60px] h-[88px] bg-[#10111A] blur-[7.5px] pointer-events-none" />
      </div>
    </section>
  );
};

export default MarqueeSection;
