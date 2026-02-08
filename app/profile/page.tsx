"use client";

import { useEffect, useState } from "react";
import { api } from "../services/api";
import Link from "next/link";

export default function Profile() {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await api.get("/profile/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          <p className="mt-4 text-white text-lg">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-white text-lg mb-4">Could not load profile</p>
          <Link href="/login" className="text-blue-400 hover:text-blue-300">
            Back to login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
              <span className="text-3xl font-bold text-white">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Your Profile</h1>
            <p className="text-slate-400">Welcome back!</p>
          </div>
          
          <div className="space-y-4 mb-8">
            <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Name</label>
              <p className="text-white text-lg font-semibold mt-1">{user.name}</p>
            </div>
            
            <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Email</label>
              <p className="text-white text-lg font-semibold mt-1">{user.email}</p>
            </div>
            
            <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Website</label>
              <p className="text-white text-lg font-semibold mt-1">{user.url || "Not provided"}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/50"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
