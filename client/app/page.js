"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AmbianceCard from "@/components/ambiance/AmbianceCard";
import HeadphonesModal from "@/components/common/HeadphonesModal";
import { ambiances } from "@/lib/ambiances";

export default function AmbiancePage() {
  const router = useRouter();
  const [selectedAmbiance, setSelectedAmbiance] = useState(null);

  const handleOkay = () => {
    if (selectedAmbiance) {
      router.push(`/${selectedAmbiance}`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 relative">
      <h1 className="text-2xl font-semibold text-gray-800 mb-1">Ambiance</h1>
      <p className="text-sm text-gray-500 mb-6">
        Choose a soundscape to set the mood for your session.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {ambiances.map((ambiance) => (
          <AmbianceCard 
            key={ambiance.id} 
            ambiance={ambiance} 
            onClick={() => setSelectedAmbiance(ambiance.id)}
          />
        ))}
      </div>

      {/* Headphones Modal */}
      <HeadphonesModal
        isOpen={!!selectedAmbiance}
        onClose={() => setSelectedAmbiance(null)}
        onConfirm={handleOkay}
      />
    </div>
  );
}
