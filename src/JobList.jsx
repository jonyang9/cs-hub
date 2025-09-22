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
        <div className="">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            </div>

            {jobs.length === 0 && <p className="text-center">No Applications</p>}

            <div>
                {newJob && <JobApplication
                                job={newJob}
                                isEditing={true}
                                handleSave={handleSaveNewJob}
                                finishEditing={() => {}}
                                handleCancelNewJob={handleCancelNewJob}
                            />
                        }
            </div>     

            <div>
                {editingId === null && <button onClick={handleAddJob}>Add +</button>}
            </div>
            
        </div>
    )
}