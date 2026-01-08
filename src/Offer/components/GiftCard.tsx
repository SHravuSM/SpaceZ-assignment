"use client";

import { useToast } from "@/hooks/useToast";
import { useResponsive } from "@/hooks/useDevice";
import Image from "next/image";

interface GiftCardProps {
  brand: string;
  tag: string;
  description: string;
  bgColor?: string;
  brandLogo?: any;
}

export function GiftCard({
  brand,
  tag,
  description,
  bgColor = "#E91E63",
  brandLogo,
}: GiftCardProps) {
  const { showToast, Toast } = useToast();
  const { isMobile, isTablet, isClient } = useResponsive();

  const handleCollect = () => {
    showToast(`${brand} gift card collected!`);
  };

  if (!isClient) {
    return (
      <div className="flex overflow-hidden rounded-lg bg-white shadow-lg animate-pulse h-48" />
    );
  }

  return (
    <div
      className={`flex overflow-hidden rounded-lg bg-white shadow-lg transition-all hover:shadow-2xl duration-300 ${
        isMobile ? "flex-col" : "flex-row"
      }`}
    >
      <div
        className={`flex items-center justify-center ${
          isMobile ? "w-full h-16 flex-row" : isTablet ? "w-16" : "w-20"
        } shrink-0`}
        style={{ backgroundColor: bgColor }}
      >
        <span
          className={`whitespace-nowrap font-bold text-white tracking-wider ${
            isMobile
              ? "text-2xl"
              : isTablet
              ? "text-xl -rotate-90"
              : "text-2xl -rotate-90"
          }`}
        >
          {tag}
        </span>
      </div>

      <div className={`flex-1 ${isMobile ? "p-4" : isTablet ? "p-4" : "p-6"}`}>
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Image
              src={brandLogo}
              alt="Brand logo"
              height={50}
              width={50}
              // className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md`}
            />

            <h3
              className={`font-bold text-gray-800 tracking-wide ${
                isMobile ? "text-xl" : "text-2xl"
              }`}
            >
              {brand}
            </h3>
          </div>

          <button
            onClick={() => {
              showToast(`${brand} gift card collected!`);
            }}
            className={`rounded-md bg-gradient-to-r from-[#8B5A3C] to-[#C46B35] text-white font-semibold transition-all hover:from-[#7A4A2C] hover:to-[#B05A28] active:scale-95 shadow-md hover:shadow-lg shrink-0 ${
              isMobile ? "px-4 py-2 text-sm" : "px-6 py-2.5 text-sm"
            }`}
          >
            Collect
          </button>
        </div>

        <p
          className={`mb-3 leading-relaxed text-gray-600 ${
            isMobile ? "text-sm" : "text-base"
          }`}
        >
          {description}
        </p>

        <button
          className={`font-semibold text-gray-500 hover:text-gray-700 transition-colors inline-flex items-center gap-1 group ${
            isMobile ? "text-sm" : "text-base"
          }`}
        >
          Read more
        </button>
      </div>
      <Toast />
    </div>
  );
}
