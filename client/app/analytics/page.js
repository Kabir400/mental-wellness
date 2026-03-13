"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ambiances } from "@/lib/ambiances";
import { apiFetch } from "@/lib/api";

export default function AnalyticsPage() {
  const router = useRouter();
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          router.push("/login");
          return;
        }

        const res = await apiFetch(`${process.env.NEXT_PUBLIC_API_URL}/journal/insights`);

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch insights");
        }

        setInsights(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-slate-500 bg-slate-50">
        <svg className="animate-spin h-10 w-10 text-violet-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="font-medium animate-pulse">Analyzing your mental wellness...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-red-100 text-center max-w-md w-full">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Oops! Something went wrong</h2>
          <p className="text-slate-500 mb-6">{error || "Could not load insights."}</p>
          <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  // Gracefully handle empty states
  if (!insights || insights.totalEntries === 0) {
    return (
      <div className="min-h-screen max-w-5xl mx-auto px-6 py-10 flex flex-col pt-24">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight mb-2">Wellness Analytics</h1>
        <p className="text-slate-500 mb-12">
          Discover patterns in your mood and environment over time.
        </p>

        <div className="text-center py-24 bg-white rounded-3xl border border-slate-200 border-dashed max-w-lg mx-auto w-full">
          <div className="w-16 h-16 bg-violet-50 text-violet-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Not enough data</h3>
          <p className="text-slate-500 mb-6 px-8 leading-relaxed">
            We need more journal entries to generate your mental wellness analytics. Start journaling to unlock insights!
          </p>
          <Link 
            href="/" 
            className="inline-block px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl transition-colors shadow-sm"
          >
            Start writing
          </Link>
        </div>
      </div>
    );
  }

  // Map the most used ambiance to its visual properties
  const topAmbianceDetails = ambiances.find((a) => a.id === insights.mostUsedAmbience) || ambiances[0];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="max-w-5xl mx-auto px-6 py-10">
        
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-2">
            Wellness Analytics
          </h1>
          <p className="text-slate-600 text-lg">
            A reflection of your mental state based on your journal patterns.
          </p>
        </div>

        {/* Top Highlight Metric Grid - 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          {/* Total Entries Card */}
          <div className="bg-linear-to-br from-violet-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/10 relative overflow-hidden group">
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-700" />
            <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-indigo-500/30 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-violet-100 font-medium tracking-wide uppercase text-sm">Total Sessions</h2>
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-bold tracking-tight">{insights.totalEntries}</span>
                <span className="text-violet-200 text-lg font-medium tracking-wide">entries</span>
              </div>
              <p className="mt-4 text-violet-200 text-sm">
                You're building a strong habit of mindfulness.
              </p>
            </div>
          </div>

          {/* Top Emotion Card */}
          <div className="bg-white rounded-3xl p-8 text-slate-800 shadow-lg shadow-slate-200/50 border border-slate-100 relative overflow-hidden group">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-slate-500 font-semibold tracking-wide uppercase text-sm">Dominant Emotion</h2>
                <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center border border-rose-100 text-rose-500 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
              </div>

              <div>
                {insights.topEmotion ? (
                  <>
                    <h3 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 capitalize wrap-break-word">
                      {insights.topEmotion}
                    </h3>
                    <p className="mt-4 text-slate-500 text-sm leading-relaxed">
                      This is the most frequent feeling detected by AI across your past sessions.
                    </p>
                  </>
                ) : (
                  <p className="text-slate-400 italic">No emotions detected yet. Use the AI Analyzer on your journals!</p>
                )}
              </div>
            </div>
            
            {/* Subtle decorative background piece */}
            <div className="absolute -right-10 -bottom-10 opacity-[0.03] text-rose-500 pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom Grid - 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Most Used Ambiance Card */}
          <div className="bg-white rounded-3xl p-6 md:p-8 text-slate-800 shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center">
            <h2 className="text-slate-500 font-semibold tracking-wide uppercase text-sm mb-6 w-full text-left">
              Favorite Soundscape
            </h2>
            
            {insights.mostUsedAmbience ? (
              <>
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shadow-2xl mb-6 ring-4 ring-white">
                  <Image 
                    src={topAmbianceDetails.image} 
                    alt={topAmbianceDetails.label} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-tr from-black/40 to-transparent" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{topAmbianceDetails.label}</h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                  You spend most of your time finding peace using this specific ambiance.
                </p>
              </>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center">
                    <p className="text-slate-400 italic">No soundscapes recorded yet.</p>
                </div>
            )}
          </div>

          {/* Keywords Cloud Card */}
          <div className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden flex flex-col">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl" />
            
            <div className="flex items-center gap-3 mb-8 relative z-10">
               <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                </div>
              <h2 className="text-slate-300 font-semibold tracking-wide uppercase text-sm">
                Recent Themes
              </h2>
            </div>
            
            <div className="flex-1 flex flex-col justify-center relative z-10">
              {insights.recentKeywords && insights.recentKeywords.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {insights.recentKeywords.map((word, index) => (
                    <span 
                      key={index} 
                      className="px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl text-indigo-100 font-medium tracking-wide border border-white/10 transition-colors cursor-default text-lg shadow-sm"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center">
                  <p className="text-slate-400 font-medium">Not enough AI analysis done yet to detect themes.</p>
                  <Link href="/journals" className="inline-block mt-4 text-violet-400 text-sm hover:text-violet-300 transition-colors font-semibold">
                    Go analyze some journals →
                  </Link>
                </div>
              )}
            </div>

            <p className="text-slate-400 text-sm mt-8 relative z-10 border-t border-white/10 pt-4">
              AI-extracted keywords from your most recent journals.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
