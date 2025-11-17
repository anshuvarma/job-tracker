export default function JobTable({ data, onDelete }) {
    return (
        <div className="bg-slate-900 p-6 rounded-xl shadow-xl border border-slate-800 w-full">
            {/* FILTERS */}
            <div className="flex flex-wrap gap-4 mb-6">

                {/* Search */}
                <input
                    placeholder="Search"
                    className="bg-slate-800 text-white p-2 rounded border border-slate-700 outline-none focus:border-blue-500 flex-1 min-w-[250px]"
                />

                {/* Applied From */}
                <select className="bg-slate-800 text-white p-2 rounded border border-slate-700 outline-none focus:border-blue-500 w-40">
                    <option value="">Applied From</option>
                    <option>LinkedIn</option>
                    <option>Naukri</option>
                    <option>Indeed</option>
                    <option>Company Website</option>
                </select>

                {/* Status */}
                <select className="bg-slate-800 text-white p-2 rounded border border-slate-700 outline-none focus:border-blue-500 w-40">
                    <option value="">Status</option>
                    <option>Applied</option>
                    <option>Interviewing</option>
                    <option>Rejected</option>
                    <option>In Talk With HR</option>
                </select>

                {/* Location */}
                <select className="bg-slate-800 text-white p-2 rounded border border-slate-700 outline-none focus:border-blue-500 w-40">
                    <option value="">Location</option>
                    <option>Remote</option>
                    <option>Mumbai</option>
                    <option>Bangalore</option>
                </select>

            </div>


            {/* TABLE */}
            <table className="w-full table-auto">
                <thead className="text-slate-400 border-b border-slate-700">
                    <tr className="text-left text-sm">
                        <th className="pb-3">Company</th>
                        <th className="pb-3">Position</th>
                        <th className="pb-3">Date</th>
                        <th className="pb-3">Location</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3">Action</th> {/* NEW */}
                    </tr>
                </thead>

                <tbody>
                    {data.map((job) => (
                        <tr
                            key={job.id}
                            className="border-b border-slate-800 hover:bg-slate-800/40 transition"
                        >
                            <td className="py-3">{job.company}</td>
                            <td className="py-3">{job.position}</td>
                            <td className="py-3">{job.date}</td>
                            <td className="py-3">{job.location}</td>

                            {/* STATUS COLUMN — balanced width */}
                            <td className="py-3 w-44 pr-4">
                                <select
                                    defaultValue={job.status}
                                    className="bg-slate-800 text-white p-2 rounded border border-slate-700 outline-none focus:border-blue-500 w-44"
                                >
                                    <option>Applied</option>
                                    <option>Interviewing</option>
                                    <option>Rejected</option>
                                    <option>In Talk With HR</option>
                                </select>
                            </td>

                            {/* ACTION COLUMN — slightly spaced, not too close */}
                            <td className="py-3 w-16 text-center pl-2">
                                <button
                                    onClick={() => onDelete?.(job.id)}
                                    className="p-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded transition"
                                    title="Delete job"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5 mx-auto"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                        />
                                    </svg>
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}