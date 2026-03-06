import React, { useState } from 'react'
import { CATEGORIES } from '../data/projets.js'
import { useProjects } from '../context/ProjectsContext.jsx'

const parseCSV = (s) => s.split(',').map(x => x.trim()).filter(Boolean)

const Dashboard = () => {
  const { projects, addProject, updateProject, deleteProject } = useProjects()

  const [titre, setTitre] = useState('')
  const [descC, setDescC] = useState('')
  const [desc, setDesc] = useState('')
  const [categorie, setCategorie] = useState(CATEGORIES[0])
  const [techs, setTechs] = useState('React,Tailwind')
  const [image, setImage] = useState('')
  const [github, setGithub] = useState('')
  const [demo, setDemo] = useState('')

  const onCreate = (e) => {
    e.preventDefault()
    if (!titre.trim() || !descC.trim()) return
    addProject({
      titre,
      descriptionCourte: descC,
      description: desc || descC,
      categories: [categorie],
      technologies: parseCSV(techs),
      liens: { github, demo },
      image: image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop'
    })
    setTitre(''); setDescC(''); setDesc(''); setTechs('React,Tailwind'); setImage(''); setGithub(''); setDemo('')
  }

  return (
    <div className="container-max py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-slate-600 dark:text-slate-300 mt-1">Ajouter/modifier/supprimer vos projets (données locales).</p>
      </header>

      {/* Create form */}
      <div className="card mb-8">
        <form onSubmit={onCreate} className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Titre</label>
            <input className="input" value={titre} onChange={e=>setTitre(e.target.value)} placeholder="Nom du projet" />
          </div>
          <div>
            <label className="label">Catégorie</label>
            <select className="input" value={categorie} onChange={e=>setCategorie(e.target.value)}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label">Description courte</label>
            <input className="input" value={descC} onChange={e=>setDescC(e.target.value)} placeholder="Brève description" />
          </div>
          <div className="md:col-span-2">
            <label className="label">Description</label>
            <textarea className="input" rows="4" value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Détail du projet" />
          </div>
          <div>
            <label className="label">Technologies (séparées par des virgules)</label>
            <input className="input" value={techs} onChange={e=>setTechs(e.target.value)} placeholder="React,Tailwind,..." />
          </div>
          <div>
            <label className="label">Image (URL)</label>
            <input className="input" value={image} onChange={e=>setImage(e.target.value)} placeholder="https://..." />
          </div>
          <div>
            <label className="label">GitHub (URL)</label>
            <input className="input" value={github} onChange={e=>setGithub(e.target.value)} placeholder="https://github.com/..." />
          </div>
          <div>
            <label className="label">Démo (URL)</label>
            <input className="input" value={demo} onChange={e=>setDemo(e.target.value)} placeholder="https://..." />
          </div>
          <div className="md:col-span-2">
            <button className="btn-primary" type="submit">Ajouter le projet</button>
          </div>
        </form>
      </div>

      
      <div className="grid gap-4">
        {projects.map(p => (
          <div key={p.id} className="card">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h3 className="font-semibold">{p.titre}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{p.descriptionCourte}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn" onClick={() => updateProject(p.id, { titre: p.titre + ' (modifié)' })}>
                  Renommer vite
                </button>
                <button className="btn" onClick={() => deleteProject(p.id)}>Supprimer</button>
              </div>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <p className="text-slate-600 dark:text-slate-300">Aucun projet pour le moment.</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard
