import { NavLink, Outlet } from 'react-router-dom'
import './App.css'
import './styles/app.scss'

const CODES = ['margarita', 'mojito', 'a1', 'kir'] as const

function App() {
	return (
		<div className="layout">
			<aside className="sidebar">
				<nav>
					{CODES.map((c) => (
						<NavLink key={c} to={`/${c}`} className={({ isActive }) => (isActive ? 'active' : '')}>
							{c.charAt(0).toUpperCase() + c.slice(1)}
						</NavLink>
					))}
				</nav>
			</aside>
			<main className="main">
				<Outlet />
			</main>
		</div>
	)
}

export default App
