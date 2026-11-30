"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";

const sidebarItems = [
    {
        name: "Overview",
        href: "/Overview",
        icon: "🎂",
    },
    {
        name: "All Cakes",
        href: "/AllCakes",
        icon: "🎂",
    },
    {
        name: "All Cakes Form",
        href: "/AllCakesForm",
        icon: "➕",
    },
    {
        name: "Customer Review",
        href: "/CustomerReview",
        icon: "⭐",
    },
    {
        name: "Customer Review Form",
        href: "/CustomerReviewForm",
        icon: "✍️",
    },
    {
        name: "Customize Cake",
        href: "/CustomizeCake",
        icon: "🎨",
    },
    {
        name: "Occasions Cake",
        href: "/OccasionsCake",
        icon: "🎉",
    },
    {
        name: "Occasions Cake Form",
        href: "/OccasionsCakeForm",
        icon: "📝",
    },
];

const DashboardSidebar = () => {
    const pathname = usePathname();
    const router = useRouter();
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const { data: session } = authClient.useSession();

    const handleLogout = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/auth/signin");
                    router.refresh();
                },
            },
        });
    };

    return (
        <div className="flex flex-col h-full justify-between p-4 bg-white">
            {/* Top Section: Brand + Mobile Toggle */}
            <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-pink-100">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-xl font-extrabold text-pink-600"
                    >
                        <span>🎂</span>
                        <span>
                            cake<span className="text-gray-800">House</span>
                        </span>
                    </Link>

                    {/* Mobile Drawer Toggle */}
                    <button
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600 focus:outline-none"
                        aria-label="Toggle Dashboard Menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMobileOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Navigation Menu */}
                <nav
                    className={`${isMobileOpen ? "block" : "hidden"
                        } lg:block space-y-1.5`}
                >
                    <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                        Dashboard Menu
                    </p>

                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsMobileOpen(false)}
                                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${isActive
                                        ? "bg-pink-600 text-white shadow-sm"
                                        : "text-gray-700 hover:bg-pink-50 hover:text-pink-600"
                                    }`}
                            >
                                <span className="text-base">{item.icon}</span>
                                <span className="truncate">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom Section: Back to Store + Session Logout */}
            <div
                className={`${isMobileOpen ? "block" : "hidden"
                    } lg:block pt-4 mt-6 border-t border-pink-100 space-y-2`}
            >
                {session?.user && (
                    <div className="px-3 py-2 rounded-xl bg-pink-50/70">
                        <p className="text-xs font-bold text-gray-800 truncate">
                            {session.user.name}
                        </p>
                        <p className="text-[11px] text-gray-500 truncate">
                            {session.user.email}
                        </p>
                    </div>
                )}

                <Link
                    href="/"
                    className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-gray-600 rounded-xl hover:bg-gray-100 transition"
                >
                    <span>←</span>
                    <span>Back to Website</span>
                </Link>

                {session && (
                    <button
                        onClick={handleLogout}
                        className="w-full py-2 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition"
                    >
                        Logout
                    </button>
                )}
            </div>
        </div>
    );
};

export default DashboardSidebar;