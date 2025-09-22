import { useState } from "react";
import Project from "../Project";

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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            </div>

            <div>
                {newProject && <Project
                    project={newProject}
                    isEditing={true}
                    handleSave={handleSaveNewProject}
                    finishEditing={() => {}}
                    handleCancelNewProject={handleCancelNewProject}
                />}
            </div>

            <div>
                {editingId === null && <button onClick={handleAddProject}>Add +</button>}
            </div>
        </div>
    )

}