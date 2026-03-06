import React from 'react'

const Footer = () => {
  return (
    <footer className="site-footer mt-10">
      <div className="container-max py-8 text-sm text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-2 dark:text-slate-300">
        <p>© {new Date().getFullYear()} MonPortfolio. Tous droits réservés au ahmed oueslati.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">LinkedIn</a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">GitHub</a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">Twitter</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
