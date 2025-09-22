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
        const newLangs = langs.map((lang) => lang.id === langId ? {...lang, name: langName} : lang)
        setLocalProject({...localProject, langs: newLangs})
    }

    function handleAddLang() {
        const newLangs = [...langs, {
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
                        const filteredLangs = localProject.langs.filter(lang => lang.name.trim() !== "")
                        const projectToSave = { ...localProject, langs: filteredLangs }
                        setLocalProject(projectToSave)
                        handleSave(projectToSave, id)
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
            <div className="border flex flex-col">

                <div className="flex justify-between">
                    <h3 className="mx-6 md:mx-5 lg:mx-9">{name}</h3>
                    <p className="mx-6 md:mx-5 lg:mx-9">{status}</p>
                </div>

                <div className="flex flex-col">
                    <p className="my-0 mx-6 md:mx-5 lg:mx-9">Description:</p>
                    <p className="my-0 mx-6 md:mx-5 lg:mx-9">{description}</p>
                </div>
                

                <div className="flex justify-around px-5">
                    <div>
                        <h3 className="mb-0">Languages/Technologies</h3>
                        <ul className="pl-1 list-none mt-2">{langs.map((lang) => <li key={lang.id}>{"- " + lang.name}</li>)}</ul>
                    </div>
                    
                    <div>
                        <h3 className="mb-0">Tasks:</h3>
                        <ul className="pl-1 list-none mt-2">{tasks.map((task) => <li key={task.id}>{"- " + task.name}</li>)}</ul>
                    </div>
                </div>
                
                
                <p className="mx-6 md:mx-5 lg:mx-9">GitHub Link: {link}</p>
                

                {!disableEditing && 
                    <div className="flex justify-center gap-8 lg:gap-14">
                        <button onClick={startEditing}>Edit</button>
                        <button onClick={handleRemove}>Delete</button>
                    </div>
                }

            </div>
            
        )
    }
}