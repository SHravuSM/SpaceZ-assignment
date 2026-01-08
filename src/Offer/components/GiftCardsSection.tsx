"use client";

import { useState } from "react";
import { GiftCard } from "./GiftCard";
import Image from "next/image";

export function GiftCardsSection() {
  const [showCards, setShowCards] = useState(false);

  const giftCards = [
    {
      brand: "MYNTRA",
      tag: "₹1500",
      icon: "/Myntra.webp",
      description: "Get this gift voucher on booking above ₹2000",
    },
    {
      brand: "HAMMER",
      tag: "₹1000",
      icon: "/Hammer.webp",
      description: "Get this gift voucher on booking above ₹1500",
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-0">
      {!showCards && (
        <div className="flex flex-col items-center justify-center">
          <Image
            src="/GiftCard.webp"
            alt="Gift Cards"
            width={500}
            height={300}
          />
          <button
            onClick={() => setShowCards(true)}
            className="w-full bg-[#C46B35] mt-2 hover:bg-[#B05A28] text-white font-light py-2 rounded-sm transition-all duration-300 text-lg shadow-md hover:shadow-lg"
          >
            Claim gift cards »
          </button>
        </div>
      )}

      {showCards && (
        <div className="space-y-4">
          {giftCards.map((card, index) => (
            <GiftCard
              key={index}
              brand={card.brand}
              tag={card.tag}
              description={card.description}
              brandLogo={card.icon}
              //   bgColor={card.bgColor}
            />
          ))}
        </div>
      )}
    </div>
  );
}
