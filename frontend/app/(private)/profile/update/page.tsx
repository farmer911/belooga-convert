"use client";

import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export default function UpdateProfilePage() {
  const { user, token } = useAuthStore();
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!user) router.push("/login");
  }, [user, router]);

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile", user?.email],
    queryFn: async () => {
      let currentToken = token;
      let res = await fetch("http://localhost:8000/api/cv/me", {
        headers: { "Authorization": `Bearer ${currentToken}` }
      });
      
      if (res.status === 401) {
        const refreshed = await useAuthStore.getState().refreshTokens();
        if (refreshed) {
          currentToken = useAuthStore.getState().token;
          res = await fetch("http://localhost:8000/api/cv/me", {
            headers: { "Authorization": `Bearer ${currentToken}` }
          });
        }
      }

      if (!res.ok) throw new Error("Failed to fetch profile");
      return res.json();
    },
    enabled: !!token
  });

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    title: "",
    about: "",
    phone: "",
    location: ""
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        first_name: profile.first_name || "",
        last_name: profile.last_name || "",
        title: profile.title || "",
        about: profile.about || "",
        phone: profile.phone || "",
        location: profile.location || ""
      });
    }
  }, [profile]);

  const mutation = useMutation({
    mutationFn: async (updatedData: any) => {
      let currentToken = token;
      let res = await fetch("http://localhost:8000/api/cv/me", {
        method: "PATCH",
        headers: {
          "Authorization": `Bearer ${currentToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData)
      });

      if (res.status === 401) {
        const refreshed = await useAuthStore.getState().refreshTokens();
        if (refreshed) {
          currentToken = useAuthStore.getState().token;
          res = await fetch("http://localhost:8000/api/cv/me", {
            method: "PATCH",
            headers: {
              "Authorization": `Bearer ${currentToken}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedData)
          });
        }
      }

      if (!res.ok) throw new Error("Failed to update profile");
      return res.json();
    },
    onSuccess: () => {
      toast.success("Profile updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["profile", user?.email] });
      router.push("/profile");
    },
    onError: (error: any) => {
      toast.error(error.message || "An error occurred while updating profile.");
    }
  });

  if (isLoading || !user) return <div className="p-8 text-center">Loading...</div>;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-text-main">Update Profile</h1>
        <button 
          onClick={() => router.push("/profile")}
          className="text-gray-500 hover:text-text-main transition-colors"
        >
          Cancel
        </button>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-md shadow-sm border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-main focus:border-brand-main"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-main focus:border-brand-main"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Senior Software Engineer"
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-main focus:border-brand-main"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. San Francisco, CA"
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-main focus:border-brand-main"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-main focus:border-brand-main"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">About Me</label>
            <textarea
              name="about"
              value={formData.about}
              onChange={handleChange}
              rows={5}
              placeholder="Tell us about your professional background..."
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-main focus:border-brand-main resize-y"
            />
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
               type="submit"
               disabled={mutation.isPending}
               className="px-6 py-2 bg-brand-main text-white font-medium rounded hover:bg-brand-hover transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {mutation.isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
