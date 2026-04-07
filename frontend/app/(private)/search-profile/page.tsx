"use client";

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

export interface ExpertProfile {
  id: string;
  name: string;
  title: string;
  location: string;
}

export default function SearchProfilePage() {
  const [query, setQuery] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ['profiles', query],
    queryFn: async () => {
      if (!query) return null;
      const res = await fetch(`http://localhost:8000/profile/search?query=${query}`);
      return res.json();
    },
    enabled: query.length > 2
  });

  return (
    <main className="min-h-screen bg-white">
      {/* Legacy Top Input Section (Often tucked in header, but keeping it visible for function) */}
      <div className="bg-gray-50 border-b border-gray-200 p-6 flex justify-center">
         <div className="w-full max-w-2xl">
            <Input 
              type="text"
              placeholder="Search..."
              value={query}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
              className="w-full text-lg p-3 rounded-sm shadow-sm"
            />
         </div>
      </div>

      <div className="container mx-auto max-w-5xl pt-5">
        <div className="row text-center mb-4">
          <div className="col-sm-12 text-[#252525] font-semibold text-lg">
            {isLoading && <span>Loading results...</span>}
            {data && <span>Showing {data.count || data.results?.length || 0} results</span>}
            {!data && !isLoading && <span>Type to search...</span>}
          </div>
        </div>
        
        <hr className="border-gray-200 mb-6" />

        <div className="row">
          <div className="col-sm-12">
            <div className="flex flex-col gap-0 border border-gray-200 rounded-sm">
              {data && data.results?.length > 0 && data.results.map((r: ExpertProfile, index: number) => (
                <div 
                  key={r.id} 
                  className={`p-6 flex items-start bg-white hover:bg-gray-50 transition-colors cursor-pointer ${
                    index !== data.results.length - 1 ? 'border-b border-gray-200' : ''
                  }`}
                >
                  <div className="w-16 h-16 rounded-full bg-gray-200 mr-6 overflow-hidden flex-shrink-0">
                     {/* Simulated User Avatar */}
                     <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(r.name)}&background=5bbbae&color=fff`} alt={r.name} className="w-full h-full object-cover"/>
                  </div>
                  <div className="flex-grow">
                    <h2 className="text-xl font-bold text-[#252525] hover:text-[var(--color-brand-main)] transition-colors">{r.name}</h2>
                    <p className="text-sm text-gray-500 mt-1 uppercase font-semibold">{r.title}</p>
                    <p className="text-sm text-gray-500 mt-1"><i className="fas fa-map-marker-alt text-gray-400 mr-1"/> {r.location}</p>
                  </div>
                  <div className="ml-auto flex items-center pt-2">
                     <span className="text-[var(--color-brand-main)] text-sm font-semibold hover:underline">View Profile</span>
                  </div>
                </div>
              ))}
              
              {data && data.results?.length === 0 && (
                <div className="p-10 text-center text-gray-500">
                  <span className="text-lg">No results found</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {data && data.results?.length > 0 && (
           <>
            <hr className="border-gray-200 mt-6 mb-6" />
            <div className="flex justify-center pb-12">
               {/* Legacy Pagination Placeholder */}
               <ul className="flex list-none gap-1">
                 <li className="px-3 py-1 border border-gray-300 rounded text-gray-500 bg-gray-50 cursor-pointer">Previous</li>
                 <li className="px-3 py-1 border border-[var(--color-brand-main)] bg-[var(--color-brand-main)] text-white rounded cursor-pointer">1</li>
                 <li className="px-3 py-1 border border-gray-300 rounded text-[var(--color-brand-main)] bg-white cursor-pointer hover:bg-gray-50">2</li>
                 <li className="px-3 py-1 border border-gray-300 rounded text-gray-500 bg-gray-50 cursor-pointer">Next</li>
               </ul>
            </div>
           </>
        )}
      </div>
    </main>
  );
}
