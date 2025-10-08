import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './app/store'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import App from './App'
import DrinksPage from './pages/DrinksPage'
import './index.css'

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{ index: true, element: <Navigate to="/margarita" replace /> },
			{ path: ':code', element: <DrinksPage /> },
			{ path: '*', element: <div style={{ padding: 24 }}>404 — Page not found</div> },
		],
	},
])

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<Provider store={store}>
			<RouterProvider router={router} />
		</Provider>
	</React.StrictMode>,
)
