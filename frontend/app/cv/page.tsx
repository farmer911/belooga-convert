"use client";

import { useCVStore } from '@/store/useCVStore';
// Note: Placeholder for actual DnD kit wrapper due to missing package install.
// We are simulating the topological Brutalist UI structure to hold the list.

export default function CVEditorPage() {
  const experiences = useCVStore((state) => state.experiences);
  const addExperience = useCVStore((state) => state.addExperience);

  return (
    <main className="min-h-screen bg-background border-l-8 border-brand-acid text-foreground p-8">
      
      <div className="flex justify-between items-end mb-12 border-b-2 border-white pb-4">
        <h1 className="text-6xl font-black uppercase tracking-tighter">Your Pipeline</h1>
        <button 
          onClick={() => addExperience({ id: Date.now().toString(), company: "New Co.", position: "Role", description: "" })}
          className="bg-brand-acid text-black font-bold uppercase px-6 py-3 hover:scale-105 transition-transform"
        >
          [+] Inject Block
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 max-w-3xl">
        {experiences.length === 0 ? (
          <div className="p-10 border-2 border-dashed border-gray-600 text-gray-500 font-mono text-center">
            {"// No experiential data found. Inject a block to begin."}
          </div>
        ) : (
          experiences.map((exp, index) => (
            <div key={exp.id} className="group relative border-2 border-white p-6 bg-[#1a1a1a] flex hover:border-brand-acid transition-colors cursor-grab active:cursor-grabbing">
              {/* Drag Handle Area */}
              <div className="w-12 border-r-2 border-gray-700 flex flex-col justify-center items-center text-gray-500 mr-6">
                <span className="font-mono text-xs mb-1">0{index + 1}</span>
                <div className="flex flex-wrap gap-1 w-4 justify-center">
                  <div className="w-1 h-1 bg-gray-500 rounded-full" />
                  <div className="w-1 h-1 bg-gray-500 rounded-full" />
                  <div className="w-1 h-1 bg-gray-500 rounded-full" />
                  <div className="w-1 h-1 bg-gray-500 rounded-full" />
                </div>
              </div>
              
              <div className="flex-1">
                <input 
                  defaultValue={exp.company} 
                  className="bg-transparent text-xl font-bold uppercase outline-none focus:text-brand-acid w-full"
                  placeholder="AUTHORITY / COMPANY"
                />
                <input 
                  defaultValue={exp.position} 
                  className="bg-transparent text-sm font-mono text-gray-400 outline-none mt-1 w-full"
                  placeholder="Designation"
                />
              </div>
            </div>
          ))
        )}
      </div>

      <div className="fixed bottom-10 right-10">
        <button className="bg-white text-black font-black uppercase text-xl px-12 py-6 hover:bg-brand-acid transition-colors shadow-[8px_8px_0px_#c8ff00]">
          SYNC TO LEDGER (SAVE)
        </button>
      </div>
    </main>
  );
}
