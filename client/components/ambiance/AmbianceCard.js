import Image from "next/image";

export default function AmbianceCard({ ambiance, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-44 w-full bg-gray-100">
        <Image
          src={ambiance.image}
          alt={ambiance.label}
          fill
          className="object-cover"
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-medium text-gray-800">{ambiance.label}</h3>
        <p className="text-sm text-gray-500 mt-1">{ambiance.description}</p>
      </div>
    </div>
  );
}
