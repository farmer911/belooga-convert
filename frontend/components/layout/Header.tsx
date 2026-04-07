"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { Menu, X, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const { user, logout } = useAuthStore();
  const isAuthenticated = !!user;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm h-[70px]">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <span className="text-brand-main font-bold text-2xl tracking-tight">Beloga</span>
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-gray-500"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {isAuthenticated ? (
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center space-x-1 text-text-main font-medium cursor-pointer outline-none">
                  <span>My Profile</span>
                  <ChevronDown size={16} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 mt-2">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-xs text-gray-500 leading-none">Signed in as</p>
                    <p className="text-sm font-bold text-text-main leading-none truncate">
                      {user?.email || "User"}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">Edit my profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/profile/settings" className="cursor-pointer">Account settings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer">
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-text-main font-medium hover:text-brand-main transition-colors">
                Login
              </Link>
              <Link
                href="/register"
                className="bg-brand-main text-white px-5 py-2 rounded font-medium hover:bg-brand-hover transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-[70px] left-0 right-0 bg-white border-b border-gray-100 shadow-lg p-4 md:hidden">
            <nav className="flex flex-col space-y-4">
              {isAuthenticated ? (
                <>
                  <div className="pb-3 border-b border-gray-100">
                    <p className="text-sm text-gray-500">Signed in as {user?.email}</p>
                  </div>
                  <Link href="/profile" className="text-text-main font-medium">Edit my profile</Link>
                  <Link href="/profile/settings" className="text-text-main font-medium">Account settings</Link>
                  <button onClick={logout} className="text-left text-red-600 font-medium pt-3 mt-2 border-t border-gray-100">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-text-main font-medium">Login</Link>
                  <Link href="/register" className="text-brand-main font-medium">Register</Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
