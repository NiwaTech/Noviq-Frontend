"use client";

import { Search, Bell, Star } from "lucide-react";
import { useState } from "react";
import { COLORS } from "@/lib/constants";


const MOCK_USER = {
    name: "David",
    avatar: "https://i.pravatar.cc/48?img=12",
    credits: 400,
};


// e.g. [{ id: "n1", message: "Your export is ready" }]
const MOCK_NOTIFICATIONS = [];


export default function TopNav({
    topnavtitlecomponent,
    searchQuery,
    setSearchQuery,
}) {
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);

    return (
        <header
            className="sticky -top-5 z-30 -mt-5"
            style={{ backgroundColor: COLORS.surface }}
        >
            <div className="mx-auto flex max-w-7xl flex-col gap-3 py-3 sm:gap-4 sm:py-4 lg:flex-row lg:items-center lg:justify-between">

                {topnavtitlecomponent}

                <div className="relative flex flex-wrap items-center gap-2">
                    {/* Search */}
                    <div className="flex h-6 w-fit items-center gap-2.5 rounded-xl px-2.5 mr-15 ">
                        <Search
                            className="h-4 w-4 shrink-0"
                            style={{ color: COLORS.textPlaceholder }}
                        />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search templates, projects..."
                            aria-label="Search templates, projects"
                            className="w-full bg-transparent text-sm focus:outline-none"
                        />
                    </div>

                    {/* Notifications Button & Popover */}
                    <div className="sm:relative">
                        <button
                            type="button"
                            aria-label="Notifications"
                            aria-expanded={notificationsOpen}
                            onClick={() => {
                                setNotificationsOpen((prev) => !prev);
                                setProfileMenuOpen(false);
                            }}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl transition-opacity hover:opacity-85"
                            style={{ backgroundColor: COLORS.surfaceAccentLight }}
                        >
                            <Bell
                                className="h-4 w-4"
                                style={{ color: COLORS.primary }}
                                fill={COLORS.primary}
                            />
                        </button>

                        {notificationsOpen && (
                            <div
                                role="region"
                                aria-label="Notifications panel"
                                className="absolute inset-x-0 top-full z-40 mt-2 rounded-2xl border p-4 shadow-md sm:inset-x-auto sm:right-0 sm:w-72"
                                style={{
                                    borderColor: COLORS.border,
                                    backgroundColor: COLORS.cardBg,
                                    color: COLORS.text,
                                }}
                            >
                                <div
                                    className="flex items-center justify-between border-b pb-2.5"
                                    style={{ borderColor: COLORS.border }}
                                >
                                    <span className="text-xs font-semibold">Notifications</span>
                                    <button
                                        type="button"
                                        onClick={() => setNotificationsOpen(false)}
                                        className="cursor-pointer text-xs hover:underline"
                                        style={{ color: COLORS.textSubtle }}
                                    >
                                        Close
                                    </button>
                                </div>
                                {MOCK_NOTIFICATIONS.length === 0 ? (
                                    <p
                                        className="mt-3 text-xs"
                                        style={{ color: COLORS.textMuted }}
                                    >
                                        No new notifications right now.
                                    </p>
                                ) : (
                                    <ul className="mt-3 space-y-2">
                                        {MOCK_NOTIFICATIONS.map((n) => (
                                            <li
                                                key={n.id}
                                                className="text-xs"
                                                style={{ color: COLORS.textMuted }}
                                            >
                                                {n.message}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Credits Pill */}
                    <div
                        className="flex h-8 items-center gap-2 rounded-lg px-2 text-xs shadow-sm"
                        style={{
                            backgroundColor: COLORS.primary,
                            color: COLORS.buttonText,
                        }}
                    >
                        <Star width={16} height={16} color={COLORS.buttonText} />
                        <span>{MOCK_USER.credits} Credits</span>
                    </div>

                    {/* Profile Button & Menu */}
                    <div className="relative sm:ml-3">
                        <button
                            type="button"
                            aria-label="Profile menu"
                            aria-expanded={profileMenuOpen}
                            onClick={() => {
                                setProfileMenuOpen((prev) => !prev);
                                setNotificationsOpen(false);
                            }}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center overflow-hidden rounded-full transition-opacity hover:opacity-85"
                            title={MOCK_USER.name}
                        >
                            <img
                                src={MOCK_USER.avatar}
                                alt={MOCK_USER.name}
                                className="h-full w-full object-cover"
                            />
                        </button>

                        {profileMenuOpen && (
                            <div
                                role="menu"
                                aria-label="Profile options"
                                className="absolute right-0 z-40 mt-2 w-52 rounded-2xl border p-2 shadow-md"
                                style={{
                                    borderColor: COLORS.border,
                                    backgroundColor: COLORS.cardBg,
                                    color: COLORS.text,
                                }}
                            >
                                <div
                                    className="border-b px-3 py-2"
                                    style={{ borderColor: COLORS.border }}
                                >
                                    <p className="text-xs font-semibold">{MOCK_USER.name}</p>
                                    <p
                                        className="text-[11px]"
                                        style={{ color: COLORS.textSubtle }}
                                    >
                                        {MOCK_USER.credits} Credits available
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => setProfileMenuOpen(false)}
                                    className="mt-1 flex w-full cursor-pointer items-center rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors hover:opacity-80"
                                    style={{ color: COLORS.text }}
                                >
                                    Account &amp; Billing
                                </button>
                                <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => setProfileMenuOpen(false)}
                                    className="flex w-full cursor-pointer items-center rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors hover:opacity-80"
                                    style={{ color: COLORS.textMuted }}
                                >
                                    Close menu
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}