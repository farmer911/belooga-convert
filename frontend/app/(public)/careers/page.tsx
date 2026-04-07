// React Server Component (No 'use client')
export default function CareersPage() {
  return (
    <main className="min-h-screen bg-[#121212] flex flex-col p-12 border-t-8 border-brand-acid text-white">
      <h1 className="text-6xl font-black uppercase tracking-tighter mb-8">Join The Machine</h1>
      <p className="font-mono text-gray-400 max-w-xl mb-12">
        We are building the 2026 standard for CV and Professional networks. Pure Brutalism. Zero lag. Infinite scale.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="border-2 border-white p-6 hover:border-brand-acid transition-colors cursor-pointer group">
          <h2 className="text-2xl font-black uppercase mb-2 group-hover:text-brand-acid transition-colors">Backend Specialist</h2>
          <p className="font-mono text-gray-500 text-sm">Python 3.14 · FastAPI · ElasticSearch</p>
        </div>
        <div className="border-2 border-white p-6 hover:border-brand-acid transition-colors cursor-pointer group">
          <h2 className="text-2xl font-black uppercase mb-2 group-hover:text-brand-acid transition-colors">Frontend Alchemist</h2>
          <p className="font-mono text-gray-500 text-sm">Next 15 · Zustand · Tailwind V4</p>
        </div>
      </div>
    </main>
  );
}
