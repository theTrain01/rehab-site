import Image from "next/image";
import { getImageUrl } from "@/lib/api-services";

interface SpecialistPhotoProps {
  photo: string;
  name: string;
  size?: "sm" | "md" | "lg";
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function getGradient(name: string): string {
  const hash = [...name].reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const gradients = [
    "from-[#286B32] to-[#0F4A2C]",
    "from-emerald-500 to-teal-700",
    "from-green-600 to-emerald-800",
    "from-teal-600 to-green-800",
    "from-emerald-600 to-[#174B27]",
  ];
  return gradients[hash % gradients.length];
}

function isPlaceholder(photo: string): boolean {
  if (!photo) return true;
  return photo.includes("placeholder");
}

export function SpecialistPhoto({ photo, name, size = "md" }: SpecialistPhotoProps) {
  if (isPlaceholder(photo)) {
    const initials = getInitials(name);
    const gradient = getGradient(name);
    const textSize = {
      sm: "text-2xl",
      md: "text-4xl sm:text-5xl",
      lg: "text-6xl md:text-7xl",
    }[size];

    return (
      <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
        {/* Декоративные круги */}
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-white/5" />
        <span className={`font-serif ${textSize} text-white font-semibold leading-none tracking-tight relative z-10`}>
          {initials}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={getImageUrl(photo)}
      alt={name}
      fill
      className="object-cover"
      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
    />
  );
}