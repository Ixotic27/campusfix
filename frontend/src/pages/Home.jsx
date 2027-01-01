import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Home() {
    return (
        <div>
            <Hero />

            <section className="mx-auto max-w-6xl px-4 pb-16">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-slate-900">Recent issues</h2>
                    <a href="/issues" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                        See all →
                    </a>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <Card
                        title="Street light not working"
                        description="Near the hostel main gate. The walkway is completely dark after 7 PM."
                        image="/street-light.jpg"
                        action={
                            <a
                                href="/issues"
                                className="text-sm font-medium text-slate-900 hover:underline"
                            >
                                View details →
                            </a>
                        }
                    />
                    <Card
                        title="Water leaking from tap"
                        description="The tap on the second floor washroom keeps dripping even when it is closed."
                        image="/leaking-tap.jpg"
                        action={
                            <a
                                href="/issues"
                                className="text-sm font-medium text-slate-900 hover:underline"
                            >
                                View details →
                            </a>
                        }
                    />
                    <Card
                        title="Wi-Fi drops in library"
                        description="Connection keeps disconnecting every few minutes on the quiet reading floor."
                        image="/library-wifi.jpg"
                        action={
                            <a
                                href="/issues"
                                className="text-sm font-medium text-slate-900 hover:underline"
                            >
                                View details →
                            </a>
                        }
                    />
                </div>
            </section>
        </div>
    )
}