"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useResponsive } from "@/hooks/useDevice";
import BottomNav from "@/Offer/components/BottomNav";
import { CouponCard } from "@/Offer/components/CouponCard";
import { PaymentOfferCard } from "@/Offer/components/PaymentOfferCard";
import { useToast } from "@/hooks/useToast";
import { Menu } from "lucide-react";
import { GiftCardsSection } from "@/Offer/components/GiftCardsSection";
import { PaymentCardsSection } from "@/Offer/components/PaymentCardsSection";

type Tab = "coupons" | "giftcards" | "payments";

export default function Offer() {
  const [activeTab, setActiveTab] = useState<Tab>("coupons");
  const [isSignedIn, setIsSignedIn] = useState<boolean>(false);
  const { showToast, Toast } = useToast();
  const { isMobile, isTablet, isDesktop, isClient } = useResponsive();

  const couponsRef = useRef<HTMLDivElement>(null);
  const giftcardsRef = useRef<HTMLDivElement>(null);
  const paymentsRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);

  useEffect(() => {
    if (!isClient) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) return;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const sectionId = entry.target.getAttribute("data-section") as Tab;
            if (sectionId) {
              setActiveTab(sectionId);
            }
          }
        });
      },
      {
        root: scrollContainerRef.current,
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    const sections = [couponsRef, giftcardsRef, paymentsRef];
    sections.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      sections.forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, [isClient]);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    isScrollingRef.current = true;

    const refMap = {
      coupons: couponsRef,
      giftcards: giftcardsRef,
      payments: paymentsRef,
    };

    const targetRef = refMap[tab];

    if (targetRef.current && scrollContainerRef.current) {
      const headerOffset = isMobile ? 140 : isTablet ? 150 : 160;
      const elementPosition = targetRef.current.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      scrollContainerRef.current.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      setTimeout(() => {
        isScrollingRef.current = false;
      }, 1000);
    }
  };

  if (!isClient) {
    return (
      <div className="flex h-screen w-full flex-col bg-white">
        <header className="sticky top-0 z-50 flex items-center justify-between border-b-2 border-gray-200 bg-white px-6 py-3 shadow-sm">
          <div className="flex items-center gap-2">
            <Image
              src="/Space_icon.webp"
              alt="SpaceZ Logo"
              width={100}
              height={100}
              className="h-auto w-auto"
            />
          </div>
        </header>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col bg-white overflow-hidden">
      {/* Top app bar */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-200 bg-white">
        <div
          className={`flex w-full items-center justify-between ${
            isMobile ? "px-4" : isTablet ? "px-8" : "px-12 xl:px-16"
          } py-3`}
        >
          <div className="flex items-center gap-2">
            <Image
              src="/Space_icon.webp"
              alt="SpaceZ Logo"
              width={isMobile ? 80 : isTablet ? 90 : 100}
              height={isMobile ? 80 : isTablet ? 90 : 100}
              className="h-auto w-auto"
            />
          </div>
          <button aria-label="Menu" className="p-2 -mr-2">
            <Menu
              className="rounded-none"
              color="#9A5632"
              size={isMobile ? 20 : isTablet ? 22 : 24}
            />
          </button>
        </div>
      </header>

      {/* Title + sign-in/banner */}
      <section
        className={`sticky ${
          isMobile ? "top-[60px]" : isTablet ? "top-[64px]" : "top-[68px]"
        } z-40 bg-white shadow-sm`}
      >
        <div
          className={`${
            isMobile ? "px-6" : isTablet ? "px-8" : "px-12 xl:px-16"
          } pb-0 p-6`}
        >
          <h1
            className={`${
              isMobile ? "text-xl" : isTablet ? "text-2xl" : "text-3xl"
            } font-semibold text-gray-800`}
          >
            Offers
          </h1>

          {isSignedIn ? (
            <p
              className={`mt-2 ${
                isMobile ? "text-xs" : "text-sm"
              } text-gray-600`}
            >
              Book directly with us to get exclusive benefits
            </p>
          ) : (
            <>
              <p
                className={`mt-2 ${
                  isMobile ? "text-xs" : "text-sm"
                } text-gray-600`}
              >
                Sign in to unlock exclusive additional rewards
              </p>
              <button
                onClick={() => {
                  showToast(
                    isSignedIn
                      ? "Signed out successfully"
                      : "Signed in successfully"
                  );
                  setIsSignedIn((pre) => !pre);
                }}
                className={`mt-3 ${
                  isMobile ? "w-full" : isTablet ? "w-80" : "w-96"
                } rounded-sm bg-[#C46B35] py-2.5 px-4 text-sm font-medium text-white transition-colors hover:bg-[#B05A28] active:bg-[#9A4620]`}
              >
                Sign in
              </button>
            </>
          )}

          <div
            className={`mt-4 flex ${
              isMobile ? "justify-around" : isTablet ? "gap-12" : "gap-16"
            } ${isMobile ? "text-xs" : "text-sm"} font-medium text-gray-600`}
          >
            {[
              { id: "coupons", label: "Coupons" },
              { id: "giftcards", label: "Giftcards" },
              { id: "payments", label: "Payment Offers" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id as Tab)}
                className="inline-flex flex-col items-start"
              >
                <span
                  className={`pb-2.5 transition-colors ${
                    activeTab === tab.id
                      ? "text-black font-semibold"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  {tab.label}
                </span>
                <div
                  className={`h-0.5 w-full transition-colors ${
                    activeTab === tab.id ? "bg-black" : "bg-transparent"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <main
        ref={scrollContainerRef}
        className={`flex-1 overflow-y-auto ${
          isMobile
            ? "px-4 pb-20"
            : isTablet
            ? "px-8 pb-6"
            : "px-12 xl:px-16 pb-8"
        } py-4 sm:py-6`}
      >
        <div
          ref={couponsRef}
          data-section="coupons"
          className="scroll-mt-4 mb-8 sm:mb-12"
        >
          <div className="space-y-6">
            <div>
              <h2
                className={`mb-3 sm:mb-4 ${
                  isMobile ? "text-sm" : "text-base"
                } font-semibold text-gray-700`}
              >
                Sitewide coupons:
              </h2>
              <div
                className={`grid ${
                  isMobile
                    ? "grid-cols-1 gap-3"
                    : isTablet
                    ? "grid-cols-2 gap-4"
                    : "grid-cols-3 2xl:grid-cols-4 gap-5"
                }`}
              >
                <CouponCard
                  label="LONGSTAY"
                  tag="₹1,500"
                  description="15% off when you book for 5 days or more and 20% off when you book for 30 days or more."
                />
                <CouponCard
                  label="EARLYBIRD"
                  tag="₹3,000"
                  description="15% off when you book for 5 days or more and 20% off when you book for 30 days or more."
                />
                <CouponCard
                  label="RUSHDEAL"
                  tag="Flat 10%"
                  description="15% off when you book for 5 days or more and 20% off when you book for 30 days or more."
                />
              </div>
            </div>
          </div>
        </div>

        <div
          ref={giftcardsRef}
          data-section="giftcards"
          className="scroll-mt-4 mb-8 sm:mb-12"
        >
          <div className={`${isMobile ? "space-y-6" : "space-y-8"}`}>
            <div>
              <h2
                className={`mb-3 sm:mb-4 ${
                  isMobile ? "text-sm" : "text-base"
                } font-semibold text-gray-700`}
              >
                Bonus gift cards:
              </h2>
              <div
                className={`grid ${
                  isMobile
                    ? "grid-cols-1 gap-3"
                    : isTablet
                    ? "grid-cols-2 gap-4"
                    : "grid-cols-3 2xl:grid-cols-4 gap-5"
                }`}
              >
                <GiftCardsSection />
              </div>
            </div>
          </div>
        </div>

        <div ref={paymentsRef} data-section="payments" className="scroll-mt-4">
          <div className="space-y-6">
            <div>
              <h2
                className={`mb-3 sm:mb-4 ${
                  isMobile ? "text-sm" : "text-base"
                } font-semibold text-gray-700`}
              >
                Payment offers:
              </h2>
              <div
                className={`grid ${
                  isMobile
                    ? "grid-cols-1 gap-3"
                    : isTablet
                    ? "grid-cols-2 gap-4"
                    : "grid-cols-3 2xl:grid-cols-4 gap-5"
                }`}
              >
                <PaymentCardsSection />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Toast />
      <div suppressHydrationWarning>{isMobile ? <BottomNav /> : null}</div>
    </div>
  );
}
