"use client";

import { BadgePercent, CircleUser, Compass, Heart, Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { label: "Explore", icon: <Search />, href: "/" },
  { label: "Offers", icon: <BadgePercent color="#9A5632" />, href: "/offers" },
  { label: "Bookings", icon: <Compass />, href: "/bookings" },
  { label: "Wishlist", icon: <Heart />, href: "/wishlist" },
  { label: "Sign In", icon: <CircleUser />, href: "/signin" },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t-[0.5px] border-slate-300 bg-white shadow-lg">
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href === "/offers" && pathname === "/");
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={`flex flex-col items-center gap-1 px-3 py-1 text-xs transition-colors ${
                isActive ? "text-[#C46B35] font-medium" : "text-gray-500"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
