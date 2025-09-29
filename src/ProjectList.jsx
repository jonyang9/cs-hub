import { useState } from "react";
import Project from "./Project";

export default function ProjectList() {
    const [editingId, setEditingId] = useState(null)
    const [newProject, setNewProject] = useState(null)
    const [projects, setProjects] = useState([
        {
                name: "Project 1",
                description: "My first project",
                langs: [
                    {
                        id: 6,
                        name: "Python"
                    },
                    {
                        id: 7,
                        name: "JavaScript"
                    }
                ],
                tasks: [
                    {
                        id: 9,
                        name: "Refactor"
                    }
                ],
                link: ".com",
                status: "In Progress",
                id: crypto.randomUUID()
            },
            {
                name: "project 2",
                description: "Backend",
                langs: [
                    {
                        id: 1,
                        name: "NodeJS"
                    },
                    {
                        id: 4,
                        name: "MongoDB"
                    }
                ],
                tasks: [
                    {
                        id: 12,
                        name: "Implement"
                    }
                ],
                link: ".ca",
                status: "Todo",
                id: crypto.randomUUID()
            }
    ])

    function handleAddProject() {
        let id = crypto.randomUUID()
        setNewProject({
            name: "",
            description: "",
            langs: [],
            status: "Todo",
            tasks: [],
            link: "",
            id: id
        })
        setEditingId(id)
    }

    function handleSaveNewProject(newProject) {
        setProjects([...projects, newProject])
        setEditingId(null)
        setNewProject(null)
    }

    function handleCancelNewProject() {
        setEditingId(null)
        setNewProject(null)
    }

    function handleRemoveProject(id) {
        setProjects(projects.filter((project) => project.id !== id))
    }

    function handleSaveProject(editedProject, id) {
        setProjects(projects.map((project) => project.id === id ? editedProject : project))
    }

    return (
        <div>

            <div>
                Stats
            </div>

            <div className="flex flex-col gap-15 px-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 transform transition-all duration-500 ease-out
                        opacity-0 translate-y-5"
                        
                    style={{
                        animation: 'fadeInUp 0.5s forwards',
                    }}>
                    {projects.map((project) => (
                        <Project
                            key={project.id}
                            project={project}
                            handleRemove={() => handleRemoveProject(project.id)}
                            handleSave={handleSaveProject}
                            isEditing={editingId === project.id}
                            disableEditing={editingId !== null && editingId !== project.id}
                            startEditing={() => setEditingId(project.id)}
                            finishEditing={() => setEditingId(null)}
                        />
                    ))}

                    {newProject && <Project
                        project={newProject}
                        isEditing={true}
                        handleSave={handleSaveNewProject}
                        finishEditing={() => {}}
                        handleCancelNewProject={handleCancelNewProject}
                    />}
                </div>

                {projects.length === 0 && <p className="text-center">No Projects</p>}

                <div className="flex justify-center">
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
                        onClick={handleAddProject}>Add +</button>}
                </div>
            </div>
        </div>
    )
}