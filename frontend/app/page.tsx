export default function LandingPage() {
  // Topological Choice: Extreme Asymmetry (90/10) - Pushing content heavily to one side.
  // Visual Style: Typographic Brutalism via massive H1s and sharp borders. No Glassmorphism, No standard hero split.
  
  return (
    <main className="min-h-screen relative flex items-end p-8 pb-20 sm:p-20 overflow-hidden border-2 border-brand-acid m-4">
      
      {/* 90/10 Negative Space Utilization */}
      <div className="w-full sm:w-[90%] max-w-4xl z-10 space-y-8 mix-blend-difference">
        <h1 className="text-8xl sm:text-[12rem] font-bold leading-none tracking-tighter uppercase whitespace-break-spaces text-white">
          YOUR<br/>PROFILE,<br/><span className="text-brand-acid line-through decoration-white">HACKED.</span>
        </h1>
        
        <p className="text-xl max-w-lg border-l-4 border-brand-acid pl-4 font-mono">
          We don't do boring PDF resumes. Belooga connects you natively with industry experts through secure escrow contracts. Get reviewed. Get hired.
        </p>

        <div className="flex gap-4 pt-8">
          <button className="bg-brand-acid text-black font-bold uppercase tracking-widest px-10 py-5 hover:scale-[1.02] hover:shadow-[8px_8px_0px_#fff] transition-all duration-300">
            Build CV Now
          </button>
          <button className="border-2 border-white text-white font-bold uppercase px-10 py-5 hover:bg-white hover:text-black transition-colors">
            Find Experts
          </button>
        </div>
      </div>

    </main>
  );
}
