import { useState } from 'react'

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="border-b border-slate-200 bg-white">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                {/* Brand name on the left */}
                <a href="/" className="text-xl font-bold text-slate-900">
                    CampusFix
                </a>

                {/* Desktop links (hidden on small screens, flex row on md and up) */}
                <div className="hidden items-center gap-6 md:flex">
                    <a href="/" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                        Home
                    </a>
                    <a href="/issues" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                        Issues
                    </a>
                    <a href="/report" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                        Report
                    </a>
                    <a href="/dashboard" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                        Dashboard
                    </a>
                </div>

                {/* Right side: profile icon + mobile menu button */}
                <div className="flex items-center gap-3">
                    <a
                        href="/login"
                        aria-label="Login"
                        className="rounded-full p-1.5 text-slate-700 hover:bg-slate-100"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.118a7.5 7.5 0 0 1 15 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.5-1.632Z"
                            />
                        </svg>
                    </a>

                    {/* Mobile menu button (hidden on md and up) */}
                    <button
                        type="button"
                        aria-label="Toggle menu"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 md:hidden"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                        >
                            {menuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                            )}
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile dropdown menu (only shown when menuOpen is true) */}
            {menuOpen && (
                <div className="flex flex-col gap-2 border-t border-slate-200 px-4 py-3 md:hidden">
                    <a href="/" className="rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
                        Home
                    </a>
                    <a href="/issues" className="rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
                        Issues
                    </a>
                    <a href="/report" className="rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
                        Report
                    </a>
                    <a href="/dashboard" className="rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
                        Dashboard
                    </a>
                </div>
            )}
        </header>
    )
}