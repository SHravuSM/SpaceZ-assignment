// "use client";

// import { useState, useEffect } from "react";

// type Breakpoint = "mobile" | "tablet" | "desktop";

// interface ResponsiveValues {
//   isMobile: boolean;
//   isTablet: boolean;
//   isDesktop: boolean;
//   breakpoint: Breakpoint;
//   width: number;
//   isClient: boolean;
// }

// export function useResponsive(): ResponsiveValues {
//   const [windowWidth, setWindowWidth] = useState<number>(0);
//   const [isClient, setIsClient] = useState(false);

//   useEffect(() => {
//     setIsClient(true);
//     setWindowWidth(window.innerWidth);

//     const handleResize = () => {
//       setWindowWidth(window.innerWidth);
//     };

//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const isMobile = windowWidth < 768;
//   const isTablet = windowWidth >= 768 && windowWidth < 1024;
//   const isDesktop = windowWidth >= 1024;

//   const breakpoint: Breakpoint = isMobile
//     ? "mobile"
//     : isTablet
//     ? "tablet"
//     : "desktop";

//   return {
//     isMobile,
//     isTablet,
//     isDesktop,
//     breakpoint,
//     width: windowWidth,
//     isClient,
//   };
// }




"use client";

import { useEffect, useState } from "react";

type Breakpoint = "mobile" | "tablet" | "desktop";

interface ResponsiveValues {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  breakpoint: Breakpoint;
  width: number;
  isClient: boolean;
}

export function useResponsive(): ResponsiveValues {
  const [width, setWidth] = useState<number>(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const updateWidth = () => {
      setWidth(window.innerWidth);
    };

    updateWidth(); // set real width immediately on mount
    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  /**
   * 🔒 HYDRATION SAFETY:
   * Before client mount, we force a neutral state
   * so server & first client render match.
   */
  if (!isClient) {
    return {
      isMobile: false,
      isTablet: false,
      isDesktop: false,
      breakpoint: "mobile", // fallback to keep type compatibility
      width: 0,
      isClient: false,
    };
  }

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;

  const breakpoint: Breakpoint = isMobile
    ? "mobile"
    : isTablet
    ? "tablet"
    : "desktop";

  return {
    isMobile,
    isTablet,
    isDesktop,
    breakpoint,
    width,
    isClient: true,
  };
}
