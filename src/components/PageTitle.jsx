export default function PageTitle({ title, subtitle }) {
    return (
        <div className="mb-6">
            <h1 className="text-3xl font-bold text-white">{title}</h1>
            {subtitle && (
                <p className="text-slate-400 text-sm mt-1">
                    {subtitle}
                </p>
            )}
        </div>
    );
}
