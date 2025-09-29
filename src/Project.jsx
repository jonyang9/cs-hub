import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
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

    function handleDragEnd(result) {
        const { source, destination } = result;
        if (!destination) return;
        const newTasks = Array.from(tasks);
        const [movedTask] = newTasks.splice(source.index, 1);
        newTasks.splice(destination.index, 0, movedTask);
        setLocalProject({ ...localProject, tasks: newTasks });
    }

    function handleAddTask() {
        const newTask = { id: crypto.randomUUID(), name: "" };
        setLocalProject({ ...localProject, tasks: [...localProject.tasks, newTask] });
    }

    function handleTaskChange(taskId, value) {
        const newTasks = localProject.tasks.map(task =>
            task.id === taskId ? { ...task, name: value } : task
        );
        setLocalProject({ ...localProject, tasks: newTasks });
    }

    function handleDeleteTask(taskId) {
        const newTasks = localProject.tasks.filter(task => task.id !== taskId);
        setLocalProject({ ...localProject, tasks: newTasks });
    }

    if (isEditing) {
        return (
            <div className="rounded-2xl border-[2px] p-5 flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row">
                    <div className="flex flex-col flex-1 justify-around">
                        <div>
                            <label htmlFor="name">Name:</label>
                            <input 
                                style={{
                                    borderColor: missingFields.includes("name") ? "red" : "none"
                                }}
                                className="border-2 border-gray-400 rounded-md px-3 py-1"
                                type="text"
                                name="name"
                                id="name"
                                value={name}
                                onChange={(e) => handleFieldChange("name", e.target.value)}
                            />
                        </div>

                        <div>
                            <label htmlFor="status">Status:</label>
                            <select 
                                name="status" 
                                id="status" 
                                value={status}
                                onChange={(e) => handleFieldChange("status", e.target.value)}
                                className="border-2 border-gray-400 rounded-md px-3 py-1"
                                >
                            
                                <option value="Todo">Todo</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="link">GitHub Link:</label>
                                <input 
                                    type="text"
                                    name="link"
                                    id="link"
                                    value={link}
                                    onChange={(e) => handleFieldChange("link", e.target.value)}
                                    className="border-2 border-gray-400 rounded-md px-3 py-1"
                                />
                        </div>
                    </div>
                    
                    <div className="flex-1">
                        <label htmlFor="description">Description:</label>
                        <textarea 
                            name="description" 
                            id="description" 
                            rows={4} 
                            cols={50}
                            value={description}
                            onChange={(e) => handleFieldChange("description", e.target.value)}
                            className="w-64 h-16 border-2 border-gray-400 rounded-md px-3 py-1"
                        >
                        </textarea>
                    </div>
                </div>
                
                <div className="flex flex-col sm:flex-row">
                    <div className="flex-1">
                        <p>Languages/Technologies</p>
                        {langs.map((lang) => (
                            <input
                                key={lang.id}
                                value={lang.name}
                                onChange={(e) => handleLangChange(lang.id, e.target.value)}
                                className="border-2 border-gray-400 rounded-md px-3 py-1"
                            />
                        ))}
                        <button onClick={handleAddLang}>Add:</button>
                    </div>

                    <div className="flex-1">
                        <p>Tasks: <span className="italic text-gray-600">(drag & drop)</span></p>
                        <DragDropContext onDragEnd={handleDragEnd}>
                            <Droppable droppableId="tasks">
                                {(provided) => (
                                    <div {...provided.droppableProps} ref={provided.innerRef}>
                                        {localProject.tasks.map((task, index) => (
                                            <Draggable key={task.id} draggableId={task.id} index={index}>
                                                {(provided) => (
                                                    <div
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        className="flex items-center justify-between p-2 my-1 bg-gray-200"
                                                        style={provided.draggableProps.style}
                                                    >
                                                        <input
                                                            value={task.name}
                                                            onChange={(e) => handleTaskChange(task.id, e.target.value)}
                                                            placeholder="Task name"
                                                        />
                                                        <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </DragDropContext>
                        <button onClick={handleAddTask}>Add Task</button>
                    </div>
                </div>
                
                <div className="flex justify-center gap-7">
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
                            const filteredTasks = localProject.tasks.filter(task => task.name.trim() !== "")
                            const projectToSave = { ...localProject, langs: filteredLangs, tasks: filteredTasks }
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
            
            </div>
        )
    } else {
        return (
            <div className="border flex flex-col p-6 md:p-5 lg:p-7 rounded-2xl border-[2px]">

                <div className="flex justify-between">
                    <h3 className="mt-0 text-3xl">{name}</h3>
                    <p className="mt-0">{status}</p>
                </div>

                <div className="flex flex-col">
                    <p className="my-0 mx-6 md:mx-5 lg:mx-9">Description:</p>
                    <p className="my-0 mx-6 md:mx-5 lg:mx-9">{description}</p>
                </div>
                

                <div className="flex justify-around px-5">
                    <div>
                        <h3 className="mb-0">Languages/ Technologies</h3>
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
                        <button 
                            onClick={startEditing} 
                            className="px-4 py-2 
                                        rounded-full 
                                        bg-gradient-to-r from-gray-100 to-white 
                                        shadow-md 
                                        font-semibold 
                                        hover:shadow-lg 
                                        hover:-translate-y-1 
                                        active:translate-y-1 
                                        transition-all duration-200">Edit
                        </button>
                        <button 
                            onClick={handleRemove}
                            className="px-4 py-2 
                                        rounded-full 
                                        bg-gradient-to-r from-gray-100 to-white 
                                        shadow-md 
                                        font-semibold 
                                        hover:shadow-lg 
                                        hover:-translate-y-1 
                                        active:translate-y-1 
                                        transition-all duration-200">Delete</button>
                    </div>
                }

            </div>
            
        )
    }
}