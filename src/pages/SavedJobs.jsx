import AddSavedJobPanel from "../components/AddSavedJobPanel";
import JobTable from "../components/JobTable";

export default function SavedJobs() {
    const savedJobs = [
        {
            id: 1,
            company: "Netflix",
            position: "Product Manager",
            date: "2024-02-12",
            location: "Hyderabad",
            status: "Saved",
        },
    ];

    return (
        <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
            <AddSavedJobPanel />
            <JobTable data={savedJobs} />
        </div>
    );
}
