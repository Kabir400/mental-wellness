"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ambiances } from "@/lib/ambiances";

export default function AmbiancePlayerPage() {
  const router = useRouter();
  const params = useParams();
  const ambianceId = params?.ambiance;

  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);

  // Find the selected ambiance details
  const ambiance = ambiances.find((a) => a.id === ambianceId);

  // Redirect if invalid ambiance
  useEffect(() => {
    if (!ambiance) {
      router.push("/");
    }
  }, [ambiance, router]);

  if (!ambiance) return null;

  const togglePlayback = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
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
          className="object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={`/${ambiance.id}.mp3`}
        autoPlay
        loop
        className="hidden"
      />

      {/* Top Navbar / Back Button */}
      <div className="relative z-10 px-6 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
        >
          <div className="p-2 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </div>
          <span className="font-medium">Back to library</span>
        </Link>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2 drop-shadow-lg">
          {ambiance.label}
        </h1>
        <p className="text-white/80 text-lg md:text-xl font-medium max-w-md drop-shadow-md mb-12">
          {ambiance.description}
        </p>

        {/* Animated Playing Indicator / Play Pause */}
        <button
          onClick={togglePlayback}
          className="w-24 h-24 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md flex items-center justify-center transition-all duration-300 group shadow-2xl relative mb-12"
        >
          {isPlaying ? (
            <div className="flex items-center gap-1.5 w-10 justify-center h-10">
              <div className="w-1.5 h-6 bg-white rounded-full animate-pulse blur-[0.5px]" style={{ animationDuration: '0.8s' }} />
              <div className="w-1.5 h-10 bg-white rounded-full animate-pulse blur-[0.5px]" style={{ animationDuration: '0.5s', animationDelay: '0.2s' }} />
              <div className="w-1.5 h-4 bg-white rounded-full animate-pulse blur-[0.5px]" style={{ animationDuration: '1s', animationDelay: '0.4s' }} />
              <div className="w-1.5 h-8 bg-white rounded-full animate-pulse blur-[0.5px]" style={{ animationDuration: '0.6s', animationDelay: '0.1s' }} />
            </div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white ml-2 opacity-90 group-hover:opacity-100" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}

          {/* Ripple Effect (only when playing) */}
          {isPlaying && (
            <>
              <div className="absolute inset-0 rounded-full border border-white/30 animate-ping" style={{ animationDuration: '3s' }} />
              <div className="absolute -inset-4 rounded-full border border-white/10 animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }} />
            </>
          )}
        </button>

        {/* Create Journal Button */}
        <Link
          href={`/${ambiance.id}/create-journal`}
          className="flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:bg-blue-50 hover:scale-105 hover:text-blue-600 transition-all duration-300 shadow-xl"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          Write a Journal
        </Link>
      </div>
    </div>
  );
}
