// React Server Component (No 'use client')
export default function HelpPage() {
  return (
    <main className="min-h-screen bg-[#121212] flex flex-col p-12 border-t-8 border-brand-acid text-white">
      <h1 className="text-6xl font-black uppercase tracking-tighter mb-8">System Manual</h1>
      
      <div className="space-y-6 max-w-3xl">
        <div className="border-l-4 border-brand-acid pl-6">
          <h2 className="text-2xl font-black uppercase mb-2">How to build a CV?</h2>
          <p className="font-mono text-gray-400">Navigate to your Dashboard. Enter the CV Builder. We use direct SQLAlchemy 2.0 selectinload mappings. What you save is instantly synced. Drag and Drop to reorder your experience.</p>
        </div>
        <div className="border-l-4 border-brand-acid pl-6">
          <h2 className="text-2xl font-black uppercase mb-2">Payment stuck in Escrow?</h2>
          <p className="font-mono text-gray-400">All expert review payments are locked. If the expert does not reply in 7 days, our cron-jobs auto refund you 100%.</p>
        </div>
      </div>
    </main>
  );
}
