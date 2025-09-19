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
            <div style={
                {
                    border: "black solid 1px"
                }
            }
            >
                <div>
                    <label htmlFor="company">Company*: </label>
                    <input
                        style={{
                            borderColor: missingFields.includes("company") ? "red" : "none"
                        }}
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
                    />
                </div>

                <p>* Indicates required fields.</p>

                <button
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
        )
    } else {
        return (
            <div style={
                {
                    border: "black solid 1px"
                }
            }
            
            >
                <div>
                    <h3>{company}</h3>
                    <span>{status}</span>
                </div>

                <div>
                    <p>Position: {position}</p>
                    <p>Location: {location}</p>
                    <p>Start Date: {handleEmptyFieldValue(startDate)}</p>
                    <p>Duration: {handleEmptyFieldValue(duration) }</p>
                    <p>Application Deadline: {handleEmptyFieldValue(deadline)}</p>
                    <p>Date Applied: {handleEmptyFieldValue(dateApplied)}</p>
                    <p>Interview Date: {handleEmptyFieldValue(interviewDate)}</p>
                    <p>Link: {handleEmptyFieldValue(applicationLink)}</p>
                </div>

                {
                    !disableEditing && 
                    <div>
                        <button onClick={ handleRemove }>Remove</button>
                        <button onClick={ startEditing }>Edit</button>
                    </div>
                }
                
            </div>
        )
    }
}