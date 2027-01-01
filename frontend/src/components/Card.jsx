export default function Card({ title, description, image, action }) {
    return (
        <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
            {/* Image area: shows the photo if provided, otherwise a grey placeholder */}
            {image ? (
                <img
                    src={image}
                    alt={title}
                    className="h-44 w-full object-cover"
                />
            ) : (
                <div className="flex h-44 items-center justify-center bg-slate-100 text-sm text-slate-500">
                    Issue image
                </div>
            )}

            {/* Text area */}
            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600">{description}</p>

                {/* Optional action (only rendered if passed in) */}
                {action && <div className="mt-4">{action}</div>}
            </div>
        </article>
    )
}