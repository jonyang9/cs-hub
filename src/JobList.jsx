import { useState } from "react";
import JobApplication from "./JobApplication";

export default function JobList() {
    const [isEditing, setIsEditing] = useState(false)
    const [newJob, setNewJob] = useState({})
    const [jobs, setJobs] = useState([]) // use an initializer function later to retrieve from localStorage

    function handleAddJob() {
        
    }

    function handleRemoveJob(id) {
        setJobs(jobs.filter( (job) => job.id !== id))
    }

    function handleSaveJob(editedJob, id) {
        setJobs(jobs.map( (job) => job.id === id ? editedJob : job ))
    }

    function handleEditJob() {
        setIsEditing(true)
    }

    function handleFinishEditJob() {
        setIsEditing(false)
    }

    return (
        <div>
            <div>
                {jobs.map((job) => <JobApplication key={job.id} job={job} handleSave={handleSaveJob} handleRemove={handleRemoveJob} canEdit={!isEditing} handleEdit={handleEditJob} handleFinishEdit={handleFinishEditJob}/>)}
            </div>        

            <div>
                <button onClick={handleAddJob}>Add +</button>
            </div>
            
        </div>
    )
}