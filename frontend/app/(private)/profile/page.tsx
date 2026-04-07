"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PenSquare, Video, Briefcase, GraduationCap, MapPin, Mail, Phone, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
  const { user, token } = useAuthStore();
  const router = useRouter();
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  useEffect(() => {
    if (hasHydrated && !user) {
      router.push("/login");
    }
  }, [user, router, hasHydrated]);

  const { data: profile, isLoading, error } = useQuery({
    queryKey: ["profile", user?.email],
    queryFn: async () => {
      let currentToken = token;
      let res = await fetch("http://localhost:8000/api/cv/me", {
        headers: {
          "Authorization": `Bearer ${currentToken}`
        }
      });

      // If token expired, try to refresh
      if (res.status === 401) {
        const refreshed = await useAuthStore.getState().refreshTokens();
        if (refreshed) {
          currentToken = useAuthStore.getState().token;
          res = await fetch("http://localhost:8000/api/cv/me", {
            headers: { "Authorization": `Bearer ${currentToken}` }
          });
        }
      }

      if (!res.ok) {
        if (res.status === 401) useAuthStore.getState().logout();
        throw new Error("Failed to fetch profile");
      }
      return res.json();
    },
    enabled: !!token && hasHydrated,
    staleTime: 5 * 60 * 1000,
  });

  if (!hasHydrated || isLoading) {
    return (
      <div className="bg-gray-50 min-h-screen pb-12 w-full">
        <Skeleton className="h-64 md:h-80 w-full rounded-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-[-80px] relative z-10">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="w-full lg:w-1/3 flex flex-col gap-6">
              <div className="bg-white rounded-md shadow-sm p-6 border border-gray-100 flex flex-col items-center">
                <Skeleton className="w-32 h-32 rounded-full mb-6 border-4 border-white shadow-md relative mt-[-20px]" />
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2 mb-8" />
                <div className="w-full space-y-3 mb-6">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                </div>
                <Skeleton className="h-10 w-full rounded" />
              </div>
            </div>
            <div className="w-full lg:w-2/3 flex flex-col gap-6 pt-[80px] lg:pt-0">
              <div className="bg-white rounded-md shadow-sm p-6 border border-gray-100 lg:mt-[80px]">
                <Skeleton className="h-6 w-32 mb-4" />
                <Skeleton className="h-20 w-full" />
              </div>
              <div className="bg-white rounded-md shadow-sm p-6 border border-gray-100">
                <Skeleton className="h-6 w-40 mb-4" />
                <Skeleton className="h-48 w-full rounded-md" />
              </div>
              <div className="bg-white rounded-md shadow-sm p-6 border border-gray-100 space-y-6">
                <Skeleton className="h-6 w-32 mb-4" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (error) return <div className="p-8 text-center text-red-500">Error loading profile: {error.message}</div>;
  if (!profile) return null;

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Cover Image */}
      <div className="h-64 md:h-80 w-full bg-slate-800 relative">
        {profile.cover_image_url ? (
          <img src={profile.cover_image_url} alt="Cover" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-linear-to-r from-brand-main to-brand-hover opacity-80" />
        )}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-[-80px] relative z-10">
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Sidebar */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6">
            {/* User Info Card */}
            <div className="bg-white rounded-md shadow-sm p-6 border border-gray-100">
              <div className="flex justify-center mb-4">
                <div className="w-32 h-32 rounded-full bg-gray-200 border-4 border-white shadow-md overflow-hidden">
                  <img 
                    src={profile.image_url || `https://api.dicebear.com/7.x/initials/svg?seed=${profile.first_name} ${profile.last_name}`} 
                    alt="Avatar" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-text-main">{profile.first_name} {profile.last_name}</h1>
                <p className="text-gray-500 font-medium">{profile.title || "Professional"}</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin size={16} className="mr-3 text-gray-400" />
                  <span>{profile.location || "Earth"}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Mail size={16} className="mr-3 text-gray-400" />
                  <span>{profile.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone size={16} className="mr-3 text-gray-400" />
                  <span>{profile.phone || "Not provided"}</span>
                </div>
              </div>

              <Link 
                href="/profile/update" 
                className="w-full flex items-center justify-center py-2 px-4 border border-brand-main text-brand-main rounded hover:bg-brand-main hover:text-white transition-colors"
              >
                <PenSquare size={16} className="mr-2" />
                Edit Profile
              </Link>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6 pt-[80px] lg:pt-0">
            {/* About */}
            <div className="bg-white rounded-md shadow-sm p-6 border border-gray-100 lg:mt-[80px]">
              <h2 className="text-xl font-bold text-text-main mb-4 border-b border-gray-100 pb-2 flex justify-between items-center">
                About Me
                <Link href="/profile/update"><PenSquare size={16} className="text-gray-400 hover:text-brand-main" /></Link>
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {profile.about || "This user hasn't added an about section yet."}
              </p>
            </div>

            {/* Video Resume */}
            <div className="bg-white rounded-md shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-text-main mb-4 border-b border-gray-100 pb-2 flex items-center">
                <Video size={20} className="mr-2 text-brand-main" />
                Video Resume
              </h2>
              {profile.video_url ? (
                <div className="aspect-video bg-gray-900 rounded-md overflow-hidden relative">
                   {/* Fallback to simple link or video tag */}
                   <video src={profile.video_url} controls className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="aspect-video bg-gray-900 rounded-md flex items-center justify-center relative overflow-hidden">
                  <div className="text-center">
                    <Video size={48} className="mx-auto text-gray-500 mb-2" />
                    <p className="text-gray-400">No video resume uploaded</p>
                    <button className="mt-4 px-4 py-2 bg-brand-main text-white text-sm rounded cursor-pointer hover:bg-brand-hover">
                      Upload Video
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Experience */}
            <div className="bg-white rounded-md shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-text-main mb-4 border-b border-gray-100 pb-2 flex items-center justify-between">
                <div className="flex items-center">
                  <Briefcase size={20} className="mr-2 text-brand-main" />
                  Experience
                </div>
                <button className="text-brand-main text-sm font-medium hover:underline">+ Add</button>
              </h2>
              {profile.experiences?.length > 0 ? (
                <div className="space-y-6">
                   {profile.experiences.map((exp: any) => (
                     <div key={exp.id} className="border-l-2 border-brand-main pl-4">
                       <h3 className="font-bold text-lg">{exp.title}</h3>
                       <div className="text-gray-600 font-medium">{exp.company_name}</div>
                       <div className="text-sm text-gray-500 mb-2">{exp.from_date_month} {exp.from_date_year} - {exp.currently_work_here ? 'Present' : `${exp.to_date_month} ${exp.to_date_year}`}</div>
                       {exp.description && <p className="text-gray-700 text-sm mt-2 whitespace-pre-wrap">{exp.description}</p>}
                     </div>
                   ))}
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500 text-sm">
                  No experience added yet.
                </div>
              )}
            </div>

            {/* Education */}
            <div className="bg-white rounded-md shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-text-main mb-4 border-b border-gray-100 pb-2 flex items-center justify-between">
                <div className="flex items-center">
                  <GraduationCap size={20} className="mr-2 text-brand-main" />
                  Education
                </div>
                <button className="text-brand-main text-sm font-medium hover:underline">+ Add</button>
              </h2>
              {profile.educations?.length > 0 ? (
                <div className="space-y-6">
                   {profile.educations.map((edu: any) => (
                     <div key={edu.id} className="border-l-2 border-brand-main pl-4">
                       <h3 className="font-bold text-lg">{edu.school_name}</h3>
                       <div className="text-gray-600">{edu.degree}</div>
                     </div>
                   ))}
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500 text-sm">
                  No education added yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
