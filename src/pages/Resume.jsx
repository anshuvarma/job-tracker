import AddResumePanel from "../components/AddResumePanel";
import JobTable from "../components/JobTable";

export default function Resume() {
    const resumes = [
        {
            id: 1,
            company: "Microsoft",
            position: "SDE",
            date: "2024-02-09",
            location: "Remote",
            status: "Applied",
        },
    ];

    return (
        <div className="flex flex-col lg:flex-row gap-8 pt-10 px-4 max-w-7xl mx-auto">
            {/* LEFT PANEL */}
            <div className="lg:w-1/3 w-full">
                <AddResumePanel />
            </div>

            {/* RIGHT PANEL */}
            <div className="lg:w-2/3 w-full">
                <JobTable data={resumes} />
            </div>
        </div>
    );
}
