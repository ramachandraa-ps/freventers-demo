import React, { useState } from 'react';

const SearchForm: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Add search functionality here
  };

  return (
    <div className="flex flex-col items-center gap-5 relative">
      {/* Using the same image as footer for consistency */}
      <div className="absolute -top-8 -right-80 max-md:relative max-md:top-0 max-md:right-0 max-md:mb-4 max-md:flex max-md:justify-center">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/b5eddb9623483bbd11d7f1fe4ec967c38727e819?width=830"
          alt="Check your websites Rank in AI Platforms"
          className="w-[415px] h-7 max-sm:w-[300px] max-sm:h-5"
        />
      </div>

      <div className="w-[600px] h-11 shadow-[0_1px_2px_0_rgba(0,0,0,0.09),0_4px_4px_0_rgba(0,0,0,0.08),0_10px_6px_0_rgba(0,0,0,0.05),0_18px_7px_0_rgba(0,0,0,0.01),0_28px_8px_0_rgba(0,0,0,0.00),0_0_15px_rgba(255,223,128,0.15),0_0_30px_rgba(255,235,179,0.1),0_0_45px_rgba(255,248,220,0.05)] relative bg-white rounded-[25px] max-md:w-[90%] max-md:max-w-[500px] max-sm:w-[95%] max-sm:h-10">
        <div className="w-[600px] h-11 blur-[7px] absolute left-0 top-0 max-md:w-full max-sm:h-10" />

        <div className="flex w-[600px] h-11 justify-center items-center absolute z-[2] rounded-[30px] left-0 top-0 max-md:w-full max-sm:h-10">
          <form onSubmit={handleSubmit} className="w-[600px] h-11 relative max-md:w-full max-sm:h-10">
            <div className="inline-flex justify-end items-center gap-[225.215px] absolute w-[600px] h-11 bg-white pl-[42.688px] pr-[13.851px] py-1.5 rounded-[30px] left-0 top-0 max-md:w-full max-sm:h-10">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Check My AI Visibility"
                className="flex-1 bg-transparent border-none outline-none text-[#3E3483] text-sm font-semibold placeholder:text-[#3E3483] max-sm:text-xs"
              />

              <button
                type="submit"
                className="flex items-center gap-2.5 w-[147px] h-8 cursor-pointer bg-[#3E3483] px-[18px] py-1 rounded-2xl hover:bg-[#3E3483]/90 transition-colors max-sm:h-7 max-sm:px-3 max-sm:py-0.5"
              >
                <span className="text-[#FAFAFA] text-sm font-semibold max-sm:text-xs">
                  Generate
                </span>
                <div className="flex w-6 h-6 items-center gap-2.5 px-0.5 py-0">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18.879px] h-[19.002px] flex-shrink-0 fill-[#FAFAFA]">
                    <path d="M4.83557 9.75873C4.93288 9.49574 5.30463 9.49577 5.40198 9.75873L5.81116 10.8642C6.32109 12.2423 7.40771 13.3289 8.78577 13.8388L9.89124 14.248C10.1542 14.3453 10.1542 14.7171 9.89124 14.8144L8.78577 15.2236C7.4077 15.7335 6.3211 16.8201 5.81116 18.1982L5.40198 19.3036C5.30466 19.5666 4.93289 19.5666 4.83557 19.3036L4.42639 18.1982C3.91644 16.8201 2.82985 15.7335 1.45178 15.2236L0.346313 14.8144C0.0833597 14.717 0.0833297 14.3453 0.346313 14.248L1.45178 13.8388C2.82988 13.3289 3.91645 12.2423 4.42639 10.8642L4.83557 9.75873ZM13.775 0.696228C13.8723 0.433244 14.2441 0.433274 14.3414 0.696228L14.7506 1.8017C15.2605 3.17977 16.3472 4.26635 17.7252 4.77631L18.8307 5.18549C19.0937 5.2828 19.0937 5.65457 18.8307 5.75189L17.7252 6.16107C16.3471 6.67102 15.2606 7.75761 14.7506 9.13568L14.3414 10.2411C14.2441 10.5041 13.8723 10.5041 13.775 10.2411L13.3658 9.13568C12.8559 7.75762 11.7693 6.671 10.3912 6.16107L9.28577 5.75189C9.02281 5.65455 9.02278 5.2828 9.28577 5.18549L10.3912 4.77631C11.7693 4.26636 12.8559 3.1798 13.3658 1.8017L13.775 0.696228Z" fill="#FAFAFA" />
                  </svg>
                </div>
              </button>
            </div>

            <div className="w-6 h-6 absolute left-2 top-2.5">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 absolute left-0.5 top-0.5">
                <path d="M19.0913 13.8146C13.5298 12.7469 12.7701 11.9872 11.7029 6.42571C11.6864 6.34004 11.6406 6.26279 11.5734 6.20723C11.5061 6.15167 11.4216 6.12128 11.3343 6.12128C11.2471 6.12128 11.1626 6.15167 11.0953 6.20723C11.0281 6.26279 10.9823 6.34004 10.9658 6.42571C9.89857 11.9872 9.13888 12.7469 3.57707 13.8146C3.49142 13.831 3.41417 13.8768 3.35861 13.944C3.30304 14.0112 3.27264 14.0957 3.27264 14.1829C3.27264 14.2701 3.30304 14.3546 3.35861 14.4218C3.41417 14.489 3.49142 14.5347 3.57707 14.5511C9.13886 15.6186 9.89857 16.3777 10.9658 21.9398C10.9824 22.0254 11.0282 22.1026 11.0954 22.1581C11.1627 22.2136 11.2472 22.2439 11.3343 22.2439C11.4215 22.2439 11.506 22.2136 11.5733 22.1581C11.6405 22.1026 11.6863 22.0254 11.7029 21.9398C12.7701 16.3777 13.5298 15.6186 19.0913 14.5511C19.1769 14.5347 19.2542 14.489 19.3097 14.4218C19.3653 14.3546 19.3957 14.2701 19.3957 14.1829C19.3957 14.0957 19.3653 14.0112 19.3097 13.944C19.2542 13.8768 19.1769 13.831 19.0913 13.8146Z" fill="#3E3483" />
              </svg>
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 absolute left-[-1px] top-[-1px]">
                <path d="M18.5087 9.55077C18.4215 9.55073 18.337 9.52032 18.2697 9.46477C18.2025 9.40922 18.1567 9.33199 18.1402 9.24634C17.7643 7.28666 17.5496 7.07203 15.5899 6.69613C15.5043 6.67965 15.427 6.63384 15.3715 6.56658C15.3159 6.49932 15.2855 6.41481 15.2855 6.32758C15.2855 6.24034 15.3159 6.15583 15.3715 6.08857C15.427 6.02131 15.5043 5.97551 15.5899 5.95903C17.5499 5.58284 17.7643 5.36819 18.1402 3.40881C18.1566 3.32314 18.2024 3.24588 18.2697 3.19032C18.3369 3.13476 18.4215 3.10437 18.5087 3.10437C18.5959 3.10437 18.6805 3.13476 18.7477 3.19032C18.815 3.24588 18.8608 3.32314 18.8773 3.40881C19.2531 5.36819 19.4675 5.58284 21.4275 5.95903C21.5131 5.97551 21.5904 6.02131 21.6459 6.08857C21.7015 6.15583 21.7319 6.24034 21.7319 6.32758C21.7319 6.41481 21.7015 6.49932 21.6459 6.56658C21.5904 6.63384 21.5131 6.67965 21.4275 6.69613C19.4678 7.072 19.2531 7.28666 18.8773 9.24634C18.8607 9.33199 18.8149 9.40922 18.7477 9.46477C18.6804 9.52032 18.5959 9.55073 18.5087 9.55077ZM17.1515 6.32758C17.4683 6.43145 17.7562 6.6084 17.992 6.84412C18.2277 7.07984 18.4048 7.36773 18.5087 7.68452C18.6126 7.36773 18.7897 7.07984 19.0254 6.84412C19.2612 6.6084 19.5491 6.43145 19.866 6.32758C19.5492 6.22361 19.2613 6.04663 19.0256 5.81092C18.7898 5.57521 18.6127 5.28737 18.5087 4.97063C18.4047 5.28737 18.2276 5.5752 17.9919 5.81091C17.7561 6.04662 17.4682 6.22361 17.1515 6.32758Z" fill="#3E3483" />
              </svg>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SearchForm;
