import { useState } from "react";

export default function Project({ project, handleRemove, handleSave, isEditing, disableEditing, 
    startEditing, finishEditing, handleCancelNewProject }) {

    
        // a Project has:
        // - a name
        // - a description?
        // - languages/frameworks? an array of objects with id and
        // - status: one of completed, in progress, todo
        // - tasks (drag and drop on edit)? an array
        // - github link?
        // - an ID (for react)
    
    const [localProject, setLocalProject] = useState(project)
    const [missingFields, setMissingFields] = useState([])
    const { name, description, langs, status, tasks, link, id } = localProject
    
    function handleFieldChange(field, value) {
        setLocalProject({...localProject, [field]: value})
    }

    function handleLangChange(langId, langName) {
        newLangs = langs.map((lang) => lang.id === langId ? {...lang, name: langName} : lang)
        setLocalProject({...localProject, langs: newLangs})
    }

    function handleAddLang() {
        newLangs = [...langs, {
            id: crypto.randomUUID(),
            name: ""
        }]
        setLocalProject({...localProject, langs: newLangs})
    }

    const requiredTextFields = ["name"]

    if (isEditing) {
        return (
            <div>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input 
                        style={{
                            borderColor: missingFields.includes("name") ? "red" : "none"
                        }}
                        type="text"
                        name="name"
                        id="name"
                        value={name}
                        onChange={(e) => handleFieldChange("name", e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="description">Description:</label>
                    <textarea 
                        name="description" 
                        id="description" 
                        rows={4} 
                        cols={50}
                        value={description}
                        onChange={(e) => handleFieldChange("description", e.target.value)}
                    >
                    </textarea>
                </div>

                <div>
                    <label htmlFor="status">Status:</label>
                    <select 
                        name="status" 
                        id="status" 
                        value={status}
                        onChange={(e) => handleFieldChange("status", e.target.value)}
                        >
                    
                        <option value="Todo">Todo</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <div>
                    <span>Languages/Technologies</span>
                    {langs.map((lang) => (
                        <input
                            key={lang.id}
                            value={lang.name}
                            onChange={(e) => handleLangChange(lang.id, e.target.value)}
                        />
                    ))}
                    <button onClick={handleAddLang}>Add:</button>
                </div>

                <div>
                    <span>Tasks:</span>
                    {
                        // Logic to change tasks (drag n drop)
                    }
                    <button>Add:</button>
                </div>

                <div>
                    <label htmlFor="link">GitHub Link:</label>
                    <input 
                        type="text"
                        name="link"
                        id="link"
                        value={link}
                        onChange={(e) => handleFieldChange("link", e.target.value)}
                    />
                </div>

                <button
                    onClick={() => {
                        let missing = []
                        for (const field of requiredTextFields) {
                            if (!localProject[field].trim())
                                missing.push(field)
                        }
                        if (missing.length > 0) {
                            setMissingFields(missing)
                            return
                        }

                        setMissingFields([])
                        handleSave(localProject, id)
                        finishEditing()
                    }}
                >
                    Save
                </button>

                <button
                    onClick={() => {
                        if (handleCancelNewProject) {
                            handleCancelNewProject()
                        } else {
                            setLocalProject(project)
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
            <div>

                <div>
                    <h3>{name}</h3>
                    <span>{status}</span>
                </div>

                <div>
                    <p>Description: {description}</p>
                    <h3>Languages/Technologies</h3>
                    <ul>{langs.map((lang) => <li key={lang.id}>{lang.name}</li>)}</ul>
                    <h3>Tasks:</h3>
                    <ul>{tasks.map((task) => <li key={task.id}>{task.name}</li>)}</ul>
                    <p>GitHub Link: {link}</p>
                </div>

                {!disableEditing && 
                    <div>
                        <button onClick={startEditing}>Edit</button>
                        <button onClick={handleRemove}>Delete</button>
                    </div>
                }

            </div>
            
        )
    }
}