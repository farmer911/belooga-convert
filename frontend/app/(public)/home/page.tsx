export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#121212] flex flex-col items-center justify-center border-t-8 border-brand-acid text-white">
      <h1 className="text-8xl font-black uppercase tracking-tighter mb-4 text-center">Belooga<br/>Marketplace</h1>
      <p className="font-mono text-gray-400 mb-12 border-b-2 border-brand-acid pb-2">LEGACY MIGRATION PROTOCOL ACTIVE</p>
      
      <div className="flex gap-4">
        <a href="/login" className="bg-brand-acid text-black font-black px-8 py-4 uppercase shadow-[4px_4px_0px_#ffffff] hover:scale-105 transition-transform">Get Started</a>
        <a href="/blog" className="bg-transparent border-2 border-white px-8 py-4 font-black uppercase hover:bg-white hover:text-black transition-colors">Read Blog</a>
      </div>
    </main>
  );
}
