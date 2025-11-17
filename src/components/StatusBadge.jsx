const COLORS = {
    Applied: "bg-blue-600",
    Interviewing: "bg-yellow-400 text-black",
    Offered: "bg-green-600",
    Rejected: "bg-red-600",
    "HR Talk": "bg-purple-600",
};

export default function StatusBadge({ status }) {
    return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${COLORS[status] || "bg-slate-600"}`}>
            {status}
        </span>
    );
}
