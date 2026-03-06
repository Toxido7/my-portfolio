import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

const Connexion = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Veuillez entrer votre email et mot de passe')
      return
    }
    setError('')
    login(email, password)
    navigate('/accueil') 
  }

  return (
    <div className="container-max min-h-[calc(100vh-8rem)] flex items-center justify-center">
      <div className="w-full max-w-md card">
        <div className="mb-6 text-center">
          <h1 className="title-xl">Connexion</h1>
          <p className="subtitle mt-1">Accédez à votre espace et gérez votre portfolio.</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="label">Adresse e-mail</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@example.com"
            />
          </div>
          <div>
            <label className="label">Mot de passe</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <p className="helper mt-1">Astuce : pour la démo, n’importe quels identifiants suffisent 😉</p>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button className="btn-primary w-full" type="submit">
            Se connecter
          </button>
        </form>
      </div>
    </div>
  )
}

export default Connexion
