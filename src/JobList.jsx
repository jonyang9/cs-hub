import { useState } from "react";
import JobApplication from "./JobApplication";

export default function JobList() {
    const [editingId, setEditingId] = useState(null)
    const [newJob, setNewJob] = useState(null)
    const [jobs, setJobs] = useState([
        {
            company: "Google",
            location: "San Francisco",
            position: "Software Developer",
            status: "Todo",
            duration: "",
            dateApplied: "",
            deadline: "",
            applicationLink: "",
            startDate: "",
            interviewDate: "",
            id: crypto.randomUUID()
        },
        {
            company: "Microsoft",
            position: "Frontend Developer",
            location: "New York",
            status: "Interviewing",
            duration: "",
            dateApplied: "",
            deadline: "",
            applicationLink: "",
            startDate: "",
            interviewDate: "",
            id: crypto.randomUUID()
        }
    ]) // use an initializer function later to retrieve from localStorage

    

    function handleAddJob() {
        let id = crypto.randomUUID()
        setNewJob({
            company: "",
            position: "",
            location: "",
            status: "Applied",
            startDate: "",
            duration: "",
            dateApplied: "",
            deadline: "",
            applicationLink: "",
            interviewDate: "",
            id: id
        })
        setEditingId(id)
    }

    function handleSaveNewJob(newJob) {
        setJobs([...jobs, newJob])
        setEditingId(null)
        setNewJob(null)
    }

    function handleCancelNewJob() {
        setEditingId(null)
        setNewJob(null)
    }

    function handleRemoveJob(id) {
        setJobs(jobs.filter( (job) => job.id !== id) )
    }

    function handleSaveJob(editedJob, id) {
        setJobs(jobs.map( (job) => job.id === id ? editedJob : job ))
    }

    return (
        <div className="flex flex-col gap-4 px-10">
            <div 
                className="grid grid-cols-1 md:grid-cols-2 gap-4 transform transition-all duration-500 ease-out
                    opacity-0 translate-y-5"
                style={{
                    animation: 'fadeInUp 0.5s forwards',
                }}
            >
                {jobs.map((job) => (
                    <JobApplication 
                        key={job.id} 
                        job={job}
                        handleRemove={() => handleRemoveJob(job.id)}
                        handleSave={handleSaveJob}
                        isEditing={editingId === job.id}
                        disableEditing={editingId !== null && editingId !== job.id}
                        startEditing={() => setEditingId(job.id)}
                        finishEditing={() => setEditingId(null)}
                    />
                ))}

                {newJob && <JobApplication
                                job={newJob}
                                isEditing={true}
                                handleSave={handleSaveNewJob}
                                finishEditing={() => {}}
                                handleCancelNewJob={handleCancelNewJob}
                            />
                        }
            </div>

            {jobs.length === 0 && <p className="text-center">No Applications</p>}
    

            <div className="flex justify-center my-5">
                {editingId === null && <button
                    className="px-4 py-2 
                                rounded-full 
                                bg-gradient-to-r from-gray-100 to-white 
                                shadow-md 
                                font-semibold 
                                hover:shadow-lg 
                                hover:-translate-y-1 
                                active:translate-y-1 
                                transition-all duration-200"
                    onClick={handleAddJob}>Add +</button>}
            </div>
            
        </div>
    )
}