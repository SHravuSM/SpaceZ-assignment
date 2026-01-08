"use client";

import { useToast } from "@/hooks/useToast";
import { Copy } from "lucide-react";

interface CouponCardProps {
  label: string;
  tag: string;
  description: string;
}

export function CouponCard({ label, tag, description }: CouponCardProps) {
  const { showToast, Toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(label);
    showToast(`${label} copied successfully!`);
  };

  return (
    <div className="flex max-w-md overflow-hidden rounded-sm bg-[#FDFBF9] shadow-xl">
      {/* Left Section (Tag/Price) */}
      <div className="relative flex w-24 items-center justify-center bg-[#BC6C3F] p-4">
        <span className="-rotate-90 whitespace-nowrap text-3xl font-bold text-white">
          {tag}
        </span>

        {/* Dashed Divider Decoration */}
        <div className="absolute right-[-1px] top-0 flex h-full flex-col justify-around py-0">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="h-1.5 w-[2px] bg-[#FDFBF9]" />
          ))}
        </div>
      </div>

      {/* Right Section (Content) */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-2xl font-black tracking-tight text-[#4A4A4A]">
            {label.toUpperCase()}
          </h3>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 text-lg font-bold text-[#8B4513] transition-opacity hover:opacity-80"
          >
            <Copy />
            Copy
          </button>
        </div>

        <p className="mb-6 text-lg leading-snug text-gray-500">{description}</p>

        {/* Bottom Action Area */}
        <div className="mt-auto border-t border-gray-200 pt-4">
          <button className="text-lg font-bold text-gray-600 transition-colors hover:text-gray-900">
            Read more
          </button>
        </div>
      </div>
      <Toast />
    </div>
  );
}
