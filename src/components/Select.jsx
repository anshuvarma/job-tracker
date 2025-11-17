export default function Select({ label, options = [], ...props }) {
    return (
        <div className="flex flex-col gap-1">
            {label && <label className="text-slate-300 text-sm">{label}</label>}
            <select
                {...props}
                className="bg-slate-800 text-white p-2 rounded border border-slate-700 outline-none focus:border-blue-500"
            >
                {options.map((option) => (
                    <option key={option} className="text-black">
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}
