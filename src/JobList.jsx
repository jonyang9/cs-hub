import { useState } from "react";
import JobApplication from "./JobApplication";

export default function JobList() {
    const [editingId, setEditingId] = useState(null)
    const [newJob, setNewJob] = useState({})
    const [jobs, setJobs] = useState([]) // use an initializer function later to retrieve from localStorage

    function handleAddJob() {
        
    }

    function handleRemoveJob(id) {
        setJobs(jobs.filter( (job) => job.id !== id) )
    }

    function handleSaveJob(editedJob, id) {
        setJobs(jobs.map( (job) => job.id === id ? editedJob : job ))
    }

    return (
        <div>
            <div>
                {jobs.map((job) => (
                    <JobApplication 
                        key={job.id} 
                        job={job}
                        handleRemove={handleRemoveJob}
                        handleSave={handleSaveJob} 
                        isEditing={editingId === job.id}
                        disableEditing={editingId !== null && editingId !== job.id}
                        startEditing={() => setEditingId(job.id)}
                        finishEditing={() => setEditingId(null)}
                    />
                ))}
            </div>        

            <div>
                {editingId === null && <button onClick={handleAddJob}>Add +</button>}
            </div>
            
        </div>
    )
}