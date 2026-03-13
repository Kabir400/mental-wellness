"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ambiances } from "@/lib/ambiances";
import AIAnalysisCard from "@/components/journal/AIAnalysisCard";
import { apiFetch } from "@/lib/api";

export default function SingleJournalPage() {
  const router = useRouter();
  const params = useParams();
  const [journal, setJournal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [analysisData, setAnalysisData] = useState(null);

  useEffect(() => {
    const fetchJournal = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          router.push("/login");
          return;
        }

        // Fetching specifically by ID
        const res = await apiFetch(`${process.env.NEXT_PUBLIC_API_URL}/journal/${params.id}`);

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch journal entry.");
        }

        const found = data.data;
        if (!found) {
          throw new Error("Journal entry not found.");
        }

        setJournal(found);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (params?.id) {
      fetchJournal();
    }
  }, [params?.id, router]);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await apiFetch(`${process.env.NEXT_PUBLIC_API_URL}/journal/analyze`, {
        method: "POST",
        body: JSON.stringify({ journalId: journal._id }),
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || "Failed to analyze journal");
      }

      setAnalysisData(data.data);
      setShowAnalysis(true);
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to analyze.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-slate-500 bg-slate-50">
        <svg className="animate-spin h-10 w-10 text-violet-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="font-medium animate-pulse">Reading journal...</p>
      </div>
    );
  }

  if (error || !journal) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-red-100 text-center max-w-md w-full">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Oops! Something went wrong</h2>
          <p className="text-slate-500 mb-6">{error || "Journal not found."}</p>
          <Link href="/journals" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors">
            Back to Journals
          </Link>
        </div>
      </div>
    );
  }

  const matchedAmbiance = ambiances.find((a) => a.id === journal.ambience) || ambiances[0];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Top Banner with Image */}
      <div className="relative h-72 md:h-96 w-full">
        <Image
          src={matchedAmbiance.image}
          alt={matchedAmbiance.label}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-slate-900/60 via-slate-900/40 to-slate-900/90" />
        
        {/* Navbar */}
        <div className="absolute top-0 left-0 right-0 z-10 px-6 py-6 flex items-center justify-between">
          <Link
            href="/journals"
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
          >
            <div className="p-2 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors backdrop-blur-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </div>
            <span className="font-medium drop-shadow-md">All Journals</span>
          </Link>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-6 pb-12 w-full max-w-4xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-medium rounded-full shadow-sm mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                </svg>
                {matchedAmbiance.label}
              </span>
              <h1 className="text-white text-3xl sm:text-4xl font-bold drop-shadow-lg mb-2">
                Journal Entry
              </h1>
              <p className="text-white/80 font-medium drop-shadow-md flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {formatDate(journal.createdAt || Date.now())}
              </p>
            </div>
            
            {/* Action button triggers AI analysis */}
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="group relative inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/30 text-white font-semibold rounded-2xl transition-all shadow-xl hover:shadow-glow hover:-translate-y-1 overflow-hidden"
            >
              {isAnalyzing ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : (
                <>
                  {/* Subtle animated background gradient effect on the button */}
                  <div className="absolute inset-0 bg-linear-to-r from-violet-500/0 via-fuchsia-500/20 to-violet-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                  <span className="relative z-10">Analyze Mental State</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto px-6 -mt-6 relative z-20">
        
        {/* If Analysis is Shown, popup the card here */}
        {showAnalysis && analysisData && (
          <AIAnalysisCard 
            analysis={analysisData} 
            onClose={() => setShowAnalysis(false)} 
          />
        )}

        {/* Text Body */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200">
          <p className="text-lg md:text-xl text-slate-700 leading-relaxed whitespace-pre-wrap">
            {journal.text}
          </p>
        </div>
      </div>
    </div>
  );
}
