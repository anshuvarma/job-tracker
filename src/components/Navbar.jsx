import { NavLink } from "react-router-dom";

export default function Navbar() {
    const link =
        "px-4 py-2 text-slate-400 font-medium hover:text-blue-400 transition";
    const active =
        "px-4 py-2 font-medium text-blue-400 border-b-2 border-blue-500";

    return (
        <nav className="w-full bg-slate-900 shadow">
            <div className="max-w-7xl mx-auto flex gap-6 p-4 items-center">
                <h1 className="font-bold text-xl text-blue-400">Job Journey</h1>

                <NavLink to="/" className={({ isActive }) => (isActive ? active : link)}>
                    Home
                </NavLink>

                <NavLink to="/resume" className={({ isActive }) => (isActive ? active : link)}>
                    Resume
                </NavLink>

                <NavLink to="/saved" className={({ isActive }) => (isActive ? active : link)}>
                    Saved Jobs
                </NavLink>
            </div>
        </nav>
    );
}
