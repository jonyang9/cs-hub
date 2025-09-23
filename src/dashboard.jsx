import ProjectList from "./ProjectList";
import JobList from "./JobList";
import { useState } from "react";



export default function Dashboard() {
    const [page, setPage] = useState("Internships")

    return (    
        <div className="flex flex-col gap-9">
            <p className="text-9xl text-center my-10">cs-hub</p>

            <div className="flex justify-center gap-4">
                <button onClick={() => setPage("Internships")}>Internships</button>
                <button onClick={() => setPage("Projects")}>Projects</button>
            </div>

            {page === "Internships" && <JobList/>}
            {page === "Projects" && <ProjectList/>}
        </div>
    )
}