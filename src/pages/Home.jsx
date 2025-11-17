import AddJobPanel from "../components/AddJobPanel";
import JobTable from "../components/JobTable";

export default function Home() {
    const data = [
        {
            id: 1,
            company: "Google",
            position: "Frontend Developer",
            date: "2024-02-10",
            location: "Remote",
            status: "Applied",
        },
        {
            id: 2,
            company: "Meta",
            position: "UI Engineer",
            date: "2024-02-11",
            location: "Bangalore",
            status: "Interviewing",
        },
    ];

    return (
        <div className="flex flex-col lg:flex-row gap-8 pt-8 px-4">
            {/* LEFT PANEL */}
            <div className="lg:w-1/3 w-full">
                <AddJobPanel />
            </div>

            {/* RIGHT PANEL */}
            <div className="lg:w-2/3 w-full">
                <JobTable data={data} />
            </div>
        </div>
    );
}
