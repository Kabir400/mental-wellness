"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ambiances } from "@/lib/ambiances";
import { apiFetch } from "@/lib/api";

export default function CreateJournalPage() {
  const router = useRouter();
  const params = useParams();
  const ambianceId = params?.ambiance;

  const [journalText, setJournalText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Find the selected ambiance details
  const ambiance = ambiances.find((a) => a.id === ambianceId);

  // Redirect if invalid ambiance
  useEffect(() => {
    if (!ambiance) {
      router.push("/");
    }
  }, [ambiance, router]);

  if (!ambiance) return null;

  const handleSubmit = async () => {
    if (!journalText.trim()) return;

    setIsSubmitting(true);
    
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please log in to save a journal.");
        router.push("/login");
        return;
      }

      const res = await apiFetch(`${process.env.NEXT_PUBLIC_API_URL}/journal`, {
        method: "POST",
        body: JSON.stringify({
          ambience: ambiance.id,
          text: journalText,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to save journal");
      }

      router.push("/journals");
    } catch (err) {
      console.error(err);
      alert(err.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex flex-col pt-16 -mt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={ambiance.image}
          alt={ambiance.label}
          fill
          className="object-cover opacity-30 scale-105 filter blur-sm transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/40 to-black/80" />
      </div>

      {/* Audio Element - Continue playing ambiance while writing */}
      <audio
        src={`/${ambiance.id}.mp3`}
        autoPlay
        loop
        className="hidden"
      />

      {/* Top Navbar / Back Button */}
      <div className="relative z-10 px-6 py-6 flex items-center justify-between">
        <Link
          href={`/${ambiance.id}`}
          className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
        >
          <div className="p-2 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </div>
          <span className="font-medium">Back to {ambiance.label}</span>
        </Link>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 w-full max-w-5xl mx-auto max-h-screen overflow-y-auto">
        <div className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10 shadow-2xl">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white tracking-tight mb-1">
              Write your thoughts
            </h1>
            <p className="text-white/70">
              Immersed in {ambiance.label.toLowerCase()} • Let your mind flow freely.
            </p>
          </div>

          <textarea
            value={journalText}
            onChange={(e) => setJournalText(e.target.value)}
            placeholder="How are you feeling right now? What's on your mind?"
            className="w-full h-56 sm:h-64 bg-black/20 border border-white/10 rounded-2xl p-6 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-black/30 transition-all resize-none shadow-inner text-lg leading-relaxed"
          ></textarea>

          <div className="mt-8 flex items-center justify-end">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !journalText.trim()}
              className="flex items-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all duration-300 shadow-xl"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-gray-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Finish Journal
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
