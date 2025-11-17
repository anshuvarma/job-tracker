import Input from "./Input";

export default function AddResumePanel() {
    return (
        <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-800">
            <h2 className="text-xl font-bold mb-6 text-blue-300">Upload Resume</h2>

            <div className="flex flex-col gap-5">

                <div>
                    <label className="text-slate-300 text-sm">Choose File</label>
                    <input
                        type="file"
                        className="bg-slate-800 text-slate-300 p-2 rounded border border-slate-700 cursor-pointer w-full"
                    />
                </div>

                <Input
                    label="ATS Score (Optional)"
                    placeholder="85"
                />

                <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 w-full rounded-lg font-semibold">
                    Upload Resume
                </button>
            </div>
        </div>
    );
}
