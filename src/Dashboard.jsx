import ProjectList from "./ProjectList";
import JobList from "./JobList";
import { useState } from "react";



export default function Dashboard() {
    const [page, setPage] = useState("Internships")

    return (    
        <div className="flex flex-col gap-9">

            <h1 className="text-9xl text-center my-10">cs-hub</h1>

            <div className="flex justify-center gap-4">
                <button
                    className={`px-4 py-2 
                                rounded-full 
                                bg-gradient-to-r from-gray-100 to-white 
                                shadow-md 
                                font-semibold 
                                hover:shadow-lg 
                                hover:-translate-y-1 
                                active:translate-y-1 
                                transition-all duration-200
                                ${page === "Internships" && "underline"}`}
                                
                    onClick={() => setPage("Internships")}>
                        Internships
                </button>
                <button
                    className={`px-4 py-2 
                                rounded-full 
                                bg-gradient-to-r from-gray-100 to-white 
                                shadow-md 
                                font-semibold 
                                hover:shadow-lg 
                                hover:-translate-y-1 
                                active:translate-y-1 
                                transition-all duration-200
                                ${page === "Projects" && "underline"}`}
                    onClick={() => setPage("Projects")}>Projects
                </button>
            </div>

            {page === "Internships" && <JobList/>}
            {page === "Projects" && <ProjectList/>}
        </div>
    )
}