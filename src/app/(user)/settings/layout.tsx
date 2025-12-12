"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  // 🟢 Mobile par hamesha /settings/edit-profile par redirect
  useEffect(() => {
    if (isMobile && pathname !== "/settings/edit-profile") {
      router.replace("/settings/edit-profile");
    }
  }, [isMobile, pathname, router]);

  const menu = [
    { label: "Edit Profile", href: "/settings/edit-profile" },
    { label: "Privacy Policy", href: "/settings/privacy" },
    { label: "TERMS & CONDITIONS", href: "/settings/terms-conditions" },
    { label: "Account", href: "/settings/account" },
  ];

  return (
    <div className="flex min-h-screen bg-black text-white ml-0 md:ml-[200px]">

      {/* LEFT SIDEBAR (Desktop Only) */}
      <aside className="hidden md:block w-72 border-r border-gray-800 p-6 sticky top-0 h-screen">
        <h2 className="text-xl font-semibold mt-14 mb-6">Settings</h2>

        <div className="flex flex-col gap-1">
          {menu.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition 
                  ${active
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:bg-gray-900 hover:text-white"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </aside>

      {/* RIGHT CONTENT */}
      <main className="flex-1 p-4 md:p-10">{children}</main>
    </div>
  );
}
