'use client'

const BREAKING_HEADLINES = [
  'সরকারের নতুন উন্নয়ন পরিকল্পনা ঘোষণা: পাঁচ বছরে ১০ লাখ কর্মসংস্থান সৃষ্টি হবে',
  'বাংলাদেশ ক্রিকেট দলের ঐতিহাসিক টেস্ট জয়: ইংল্যান্ডকে হারালো টাইগাররা',
  'দেশীয় প্রযুক্তি প্রতিষ্ঠানের ব্রেকথ্রু: বাংলাদেশি AI চিপ তৈরিতে সফলতা',
  'রেমিট্যান্স প্রবাহে নতুন রেকর্ড: চলতি অর্থবছরে ৩০ বিলিয়ন ডলার ছাড়াবে প্রবাসী আয়',
]

export function BreakingTicker() {
  const repeated = [...BREAKING_HEADLINES, ...BREAKING_HEADLINES]

  return (
    <div className='relative overflow-hidden bg-[#FF0000]'>
      <div className='flex items-center'>
        {/* Label */}
        <div className='relative z-10 flex shrink-0 items-center gap-1.5 bg-[#CC0000] px-4 py-2'>
          <span className='relative flex h-2 w-2'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75' />
            <span className='relative inline-flex h-2 w-2 rounded-full bg-white' />
          </span>
          <span className='text-xs font-bold tracking-wide text-white'>
            ব্রেকিং
          </span>
        </div>

        {/* Scrolling Headlines */}
        <div className='overflow-hidden'>
          <div className='animate-ticker-scroll flex whitespace-nowrap'>
            {repeated.map((headline, idx) => (
              <span
                key={idx}
                className='inline-block px-8 text-sm font-medium text-white'
              >
                {headline}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Keyframe animation via style tag */}
      <style jsx>{`
        @keyframes ticker-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-ticker-scroll {
          animation: ticker-scroll 40s linear infinite;
        }
        .animate-ticker-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
