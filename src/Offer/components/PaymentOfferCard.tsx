"use client";

import { useToast } from "@/hooks/useToast";

interface PaymentOfferCardProps {
  bank: string;
  tag: string;
  description: string;
}

export function PaymentOfferCard({
  bank,
  tag,
  description,
}: PaymentOfferCardProps) {
  const { showToast } = useToast();

  const handleApply = () => {
    showToast(`${bank} offer applied!`);
  };

  return (
    <div className="flex overflow-hidden rounded-lg bg-white shadow-md transition-shadow hover:shadow-lg">
      {/* Vertical tag */}
      <div className="flex w-16 items-center justify-center bg-gradient-to-b from-[#3B82F6] to-[#1D4ED8] p-2">
        <span className="-rotate-90 whitespace-nowrap text-sm font-bold text-white">
          {tag}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-gray-100">
            <svg
              className="h-5 w-5 text-gray-700"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
              <path
                fillRule="evenodd"
                d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h3 className="text-base font-bold text-gray-800">{bank}</h3>
        </div>
        <p className="mb-3 text-xs leading-relaxed text-gray-600">
          {description}
        </p>
        <button
          onClick={handleApply}
          className="text-xs font-semibold text-[#C46B35] hover:underline"
        >
          Read more
        </button>
      </div>
    </div>
  );
}
