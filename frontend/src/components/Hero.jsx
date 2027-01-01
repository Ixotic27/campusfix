export default function Hero() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
                {/* Left side: text and buttons */}
                <div>
                    <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
                        Report a campus problem. See when it gets fixed.
                    </h1>

                    <p className="mt-4 text-base text-slate-600 md:text-lg">
                        Tell us about a broken light, tap or Wi-Fi point and follow its status until it is resolved.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href="/report"
                            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
                        >
                            Report an issue
                        </a>
                        <a
                            href="/issues"
                            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                        >
                            View all issues
                        </a>
                    </div>
                </div>

                {/* Right side: campus image */}
                <div className="h-64 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 md:h-80">
                    <img
                        src="/gehu.webp"
                        alt="Campus building"
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>
        </section>
    )
}