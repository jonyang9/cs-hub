import { useState } from "react"


export default function JobApplication({ job, handleRemove, handleSave, isEditing, disableEditing, 
    startEditing, finishEditing, handleCancelNewJob }) {
        
    const [localJob, setLocalJob] = useState(job)
    const [missingFields, setMissingFields] = useState([])
    const { company, position, location, status, duration, startDate, dateApplied, deadline, applicationLink, id, interviewDate } = localJob

    function handleFieldChange(field, value) {
        setLocalJob( {...localJob, [field]: value} )
    }

    function handleEmptyFieldValue(s) {
        if (!s.trim()) {
            return "N/A"
        }
        return s
    }

    const requiredTextFields = ["company", "position", "location"]

    if (isEditing) {
        return (
            <div className="rounded-2xl border-[2px] p-5 flex flex-col justify-around"
            >   

                <div className="flex flex-col items-center sm:grid sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="company">Company*: </label>
                        <input
                            style={{
                                borderColor: missingFields.includes("company") ? "red" : "none"
                            }}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                            type="text" 
                            name="company" 
                            id="company" 
                            value={company} 
                            onChange={(e) => handleFieldChange("company", e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="position">Position*: </label>
                        <input
                            style={{
                                borderColor: missingFields.includes("position") ? "red" : "none"
                            }}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                            type="text" 
                            name="position" 
                            id="position" 
                            value={position} 
                            onChange={(e) => handleFieldChange("position", e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="location">Location*: </label>
                        <input
                            style={{
                                borderColor: missingFields.includes("location") ? "red" : "none"
                            }}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                            type="text" 
                            name="location" 
                            id="location" 
                            value={location} 
                            onChange={(e) => handleFieldChange("location", e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="status">Status: </label>
                        <select 
                            name="status" 
                            id="status" 
                            value={status} 
                            onChange={(e) => handleFieldChange("status", e.target.value)}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                        >
                            <option value="Applied">Applied</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Todo">Todo</option>
                            <option value="Interviewing">Interviewing</option>
                            <option value="Ghosted">Ghosted</option>
                            <option value="Offer">Offer</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="duration">Duration: </label>
                        <input 
                            type="text" 
                            name="duration" 
                            id="duration" 
                            value={ duration } 
                            onChange={(e) => handleFieldChange("duration", e.target.value)}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                        />
                    </div>

                    <div>
                        <label htmlFor="startDate">Start Date:</label>
                        <input 
                            type="date" 
                            name="startDate" 
                            id="startDate" 
                            value={ startDate }
                            onChange={(e) => handleFieldChange("startDate", e.target.value)}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                        />
                    </div>

                    <div>
                        <label htmlFor="dateApplied">Date Applied:</label>
                        <input 
                            type="date" 
                            name="dateApplied" 
                            id="dateApplied" 
                            value={ dateApplied }
                            onChange={(e) => handleFieldChange("dateApplied", e.target.value)}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                        />
                    </div>

                    <div>
                        <label htmlFor="deadline">Application Deadline:</label>
                        <input 
                            type="date" 
                            name="deadline" 
                            id="deadline" 
                            value={ deadline }
                            onChange={(e) => handleFieldChange("deadline", e.target.value)}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                        />
                    </div>

                    <div>
                        <label htmlFor="interviewDate">Interview Date:</label>
                        <input 
                            type="date" 
                            name="interviewDate" 
                            id="interviewDate" 
                            value={ interviewDate }
                            onChange={(e) => handleFieldChange("interviewDate", e.target.value)}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                        />
                    </div>

                    <div>
                        <label htmlFor="link">Link: </label>
                        <input 
                            type="text" 
                            name="link" 
                            id="link" 
                            value={ applicationLink }
                            onChange={(e) => handleFieldChange("applicationLink", e.target.value)}
                            className="border-2 border-gray-400 rounded-md px-3 py-1"
                        />
                    </div>
                </div>
                

                <p className="text-center">* Indicates required fields.</p>
                
                <div className="flex justify-center gap-7">
                    <button
                        className="w-16"
                        onClick={() => {
                            let missing = []
                            for (const field of requiredTextFields) {
                                if (!localJob[field].trim())
                                    missing.push(field)
                            }
                            if (missing.length > 0) {
                                setMissingFields(missing)
                                return
                            }

                            setMissingFields([])
                            handleSave(localJob, id)
                            finishEditing()
                        }}
                    >
                        Save
                    </button>

                    <button
                        className="w-16"
                        onClick={() => {
                            if (handleCancelNewJob) {
                                handleCancelNewJob()
                            } else {
                                setLocalJob(job)
                                finishEditing()
                            }
                            
                        }}
                    >
                        Cancel
                    </button>
                </div>
                
            </div>
        )
    } else {
        return (
            <div className="flex flex-col rounded-2xl border-[2px]">
                <div className="flex justify-between">
                    <div className="flex flex-col">
                        <h3 className="text-3xl mx-3 my-2">{company}</h3>
                        <p className="mx-3 my-0">{status}</p>
                    </div>
                    {
                        !disableEditing && 
                        <div className="flex items-center">
                            <div className="mx-3"><button onClick={ handleRemove }>Remove</button></div>
                            <div className="mx-3"><button onClick={ startEditing }>Edit</button></div>
                        </div>
                    }
                </div>
                

                <div className="flex-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 px-5 py-3">

                    <div>
                        <p className="mb-1 italic text-gray-600">Position:</p>
                        <p className="mt-1">{position}</p>
                    </div>

                    <div>
                        <p className="mb-1 italic text-gray-600">Location:</p>
                        <p className="mt-1">{location}</p>
                    </div>
                    
                    <div>
                        <p className="mb-1 italic text-gray-600">Start Date:</p>
                        <p className="mt-1">{handleEmptyFieldValue(startDate)}</p>
                    </div>
                    
                    <div>
                        <p className="mb-1 italic text-gray-600">Duration:</p>
                        <p className="mt-1">{handleEmptyFieldValue(duration) }</p>
                    </div>
                    
                    <div>
                        <p className="mb-1 italic text-gray-600">Application Deadline:</p>
                        <p className="mt-1">{handleEmptyFieldValue(deadline)}</p>
                    </div>
                    
                    <div>
                        <p className="mb-1 italic text-gray-600">Date Applied:</p>
                        <p className="mt-1">{handleEmptyFieldValue(dateApplied)}</p>
                    </div>
                    
                    <div>
                        <p className="mb-1 italic text-gray-600">Interview Date:</p>
                        <p className="mt-1">{handleEmptyFieldValue(interviewDate)}</p>
                    </div>
                    
                    <div>
                        <p className="mb-1 italic text-gray-600">Link:</p>
                        <p className="mt-1"> {handleEmptyFieldValue(applicationLink)}</p>
                    </div>
                    
                </div>

                
                
            </div>
        )
    }
}