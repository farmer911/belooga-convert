"use client";

import { useAuthStore } from "@/store/useAuthStore";

export default function AccountSettingsPage() {
  const { user } = useAuthStore();

  if (!user) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-3xl font-bold text-text-main mb-8">Account Settings</h1>

      <div className="bg-white p-6 md:p-8 rounded-md shadow-sm border border-gray-100 space-y-8">
        {/* Email Settings */}
        <section>
          <h2 className="text-xl font-bold text-text-main mb-4 border-b border-gray-100 pb-2">Login Details</h2>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-gray-700">Email Address</p>
              <p className="text-gray-500">{user.email}</p>
            </div>
            <button className="px-4 py-2 text-sm border border-brand-main text-brand-main rounded hover:bg-brand-main hover:text-white transition-colors">
              Change Email
            </button>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-6">
            <div>
              <p className="text-sm font-medium text-gray-700">Password</p>
              <p className="text-gray-500">********</p>
            </div>
            <button className="px-4 py-2 text-sm border border-brand-main text-brand-main rounded hover:bg-brand-main hover:text-white transition-colors">
              Change Password
            </button>
          </div>
        </section>

        {/* Notifications */}
        <section>
          <h2 className="text-xl font-bold text-text-main mb-4 border-b border-gray-100 pb-2">Notifications</h2>
          <div className="space-y-4">
            <label className="flex items-center">
              <input type="checkbox" className="form-checkbox h-5 w-5 text-brand-main rounded-sm border-gray-300" defaultChecked />
              <span className="ml-3 text-gray-700">Email me when someone views my profile</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="form-checkbox h-5 w-5 text-brand-main rounded-sm border-gray-300" defaultChecked />
              <span className="ml-3 text-gray-700">Email me about new job opportunities</span>
            </label>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="pt-4 mt-8 border-t border-gray-100">
          <h2 className="text-xl font-bold text-red-600 mb-4">Danger Zone</h2>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 border border-red-200 rounded-md bg-red-50">
            <div>
              <p className="font-bold text-red-700">Deactivate Account</p>
              <p className="text-sm text-red-600">Once you delete your account, there is no going back. Please be certain.</p>
            </div>
            <button className="px-4 py-2 whitespace-nowrap bg-red-600 text-white text-sm font-medium rounded hover:bg-red-700 transition-colors">
              Deactivate
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
