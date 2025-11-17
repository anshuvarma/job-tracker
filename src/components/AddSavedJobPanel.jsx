import Input from "./Input";

export default function AddSavedJobPanel() {
    return (
        <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-800">
            <h2 className="text-xl font-bold mb-6 text-blue-300">Add Saved Job</h2>

            <div className="flex flex-col gap-5">

                <Input label="Platform" placeholder="LinkedIn" />

                <Input label="Job Title" placeholder="Senior Product Manager" />

                <textarea
                    placeholder="Paste Job Link..."
                    className="bg-slate-800 text-slate-200 p-3 rounded border border-slate-700 h-28 outline-none focus:border-blue-500"
                ></textarea>

                <button className="bg-blue-600 hover:bg-blue-700 transition text-white py-2 w-full rounded-lg font-semibold">
                    Add Job
                </button>
            </div>
        </div>
    );
}
