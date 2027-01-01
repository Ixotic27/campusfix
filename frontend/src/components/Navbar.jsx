import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="border-b border-slate-200 bg-white">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                {/* Brand name on the left */}
                <Link to="/" className="text-xl font-bold text-slate-900">
                    CampusFix
                </Link>

                {/* Desktop links */}
                <div className="hidden items-center gap-6 md:flex">
                    <Link to="/" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                        Home
                    </Link>
                    <Link to="/issues" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                        Issues
                    </Link>
                    <Link to="/report" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                        Report
                    </Link>
                    <Link to="/dashboard" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                        Dashboard
                    </Link>
                </div>

                {/* Right side: profile icon + mobile menu button */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/login"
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
                    </Link>

                    {/* Mobile menu button */}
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

            {/* Mobile dropdown menu */}
            {menuOpen && (
                <div className="flex flex-col gap-2 border-t border-slate-200 px-4 py-3 md:hidden">
                    <Link
                        to="/"
                        onClick={() => setMenuOpen(false)}
                        className="rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                        Home
                    </Link>
                    <Link
                        to="/issues"
                        onClick={() => setMenuOpen(false)}
                        className="rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                        Issues
                    </Link>
                    <Link
                        to="/report"
                        onClick={() => setMenuOpen(false)}
                        className="rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                        Report
                    </Link>
                    <Link
                        to="/dashboard"
                        onClick={() => setMenuOpen(false)}
                        className="rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                        Dashboard
                    </Link>
                </div>
            )}
        </header>
    )
}