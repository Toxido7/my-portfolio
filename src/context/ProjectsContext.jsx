
import React, { createContext, useContext, useState } from 'react'

import * as data from '../data/projets'


const initialProjects = (data && (data.default || data.projets)) || []


export const ProjectsContext = createContext({
  projects: [],
  addProject: () => {},
  updateProject: () => {},
  deleteProject: () => {},
})


export const useProjects = () => useContext(ProjectsContext)


export const ProjectsProvider = ({ children }) => {
  const [projects, setProjects] = useState(initialProjects)

  const addProject = (p) =>
    setProjects(prev => [{ ...p, id: p?.id ?? Date.now().toString() }, ...prev])

  const updateProject = (id, patch) =>
    setProjects(prev => prev.map(pr => (pr.id === id ? { ...pr, ...patch } : pr)))

  const deleteProject = (id) =>
    setProjects(prev => prev.filter(pr => pr.id !== id))

  return (
    <ProjectsContext.Provider value={{ projects, addProject, updateProject, deleteProject }}>
      {children}
    </ProjectsContext.Provider>
  )
}

export default ProjectsProvider
