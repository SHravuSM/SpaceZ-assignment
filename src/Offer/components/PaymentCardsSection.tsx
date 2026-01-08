"use client";

import { useState } from "react";
import Image from "next/image";
import { PaymentOfferCard } from "./PaymentOfferCard";

export function PaymentCardsSection() {
  const [showCards, setShowCards] = useState(false);

  const paymentCards = [
    {
      bank: "HDFC BANK",
      tag: "10% OFF",
      description: "Get 10% off on booking above ₹1500",
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-0">
      {/* Header Section */}
      {!showCards && (
        <div className="flex flex-col items-center justify-center">
          <Image
            src="/PaymentCard.webp"
            alt="Payment Card"
            width={500}
            height={300}
          />
          {/* Claim Button */}
          <button
            onClick={() => setShowCards(true)}
            className="w-full bg-[#C46B35] mt-2 hover:bg-[#B05A28] text-white font-light py-2 rounded-sm transition-all duration-300 text-lg shadow-md hover:shadow-lg"
          >
            Unlock offers »
          </button>
        </div>
      )}

      {/* Gift Cards List */}
      {showCards && (
        <div className="space-y-4">
          {paymentCards.map((card, index) => (
            <PaymentOfferCard
              key={index}
              bank={card.bank}
              tag={card.tag}
              description={card.description}
            />
          ))}
        </div>
      )}
    </div>
  );
}
