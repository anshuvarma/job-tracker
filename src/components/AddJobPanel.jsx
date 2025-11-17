import Select from "./Select";
import Input from "./Input";

export default function AddJobPanel() {
    return (
        <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-800">
            <h2 className="text-xl font-bold mb-6 text-blue-300">Add New Job</h2>

            <div className="flex flex-col gap-5">

                {/* Company */}
                <Input label="Company Name" placeholder="Google" />

                {/* Position */}
                <Input label="Position" placeholder="Frontend Developer" />

                {/* Date Applied */}
                <div className="flex flex-col">
                    <label className="text-slate-300 text-sm mb-1">Date Applied</label>
                    <input
                        type="date"
                        className="bg-slate-800 text-slate-200 p-2 rounded border border-slate-700 outline-none focus:border-blue-500"
                    />
                </div>

                {/* Location */}
                <Input label="Location" placeholder="Bangalore / Remote / Delhi" />

                {/* Applied From */}
                <Select
                    label="Applied From"
                    options={["LinkedIn", "Naukri", "Indeed", "Company Website"]}
                />

                {/* Referral */}
                <Input label="Referral (Optional)" placeholder="Referrer Name" />

    
                {/* Submit Button */}
                <button className="bg-blue-600 hover:bg-blue-700 transition text-white py-2 w-full rounded-lg font-semibold">
                    Add Job
                </button>
            </div>
        </div>
    );
}
