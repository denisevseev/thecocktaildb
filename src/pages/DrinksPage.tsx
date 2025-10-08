import { useParams } from 'react-router-dom'
import { useSearchQuery } from '../features/cocktails/cocktailsApi'

const CODES = ['margarita', 'mojito', 'a1', 'kir'] as const

export default function DrinksPage() {
	const { code } = useParams()
	const activeCode = (code as (typeof CODES)[number]) ?? CODES[0]
	const { data = [], isLoading, isError, refetch, isFetching } = useSearchQuery(activeCode)

	if (isLoading || isFetching) return <div className="content">Loading…</div>
	if (isError)
		return (
			<div className="content">
				<div>Network error. Please check connection and try again.</div>
				<button onClick={() => refetch()}>Retry</button>
			</div>
		)

	return (
		<div className="content">
			{data.map((d) => (
				<div key={d.idDrink} className="drink">
					<div className="drink__info">
						<h2 className="drink__title">{d.strDrink}</h2>
						<div className="drink__meta">
							<span>{d.strCategory}</span>
							<span>{d.strAlcoholic}</span>
							<span>{d.strGlass}</span>
						</div>
						{d.strInstructions && (
							<p className="drink__instructions">{d.strInstructions}</p>
						)}
						<div className="drink__ingredients">
							<h3>List of ingredients:</h3>
							<ul>
								{Array.from({ length: 15 }).map((_, i) => {
									const name = (d as any)[`strIngredient${i + 1}`]
									const measure = (d as any)[`strMeasure${i + 1}`]
									if (!name) return null
									return (
										<li key={i}>
											<span className="measure">{measure ?? ''}</span>
											<span className="ingredient">{name}</span>
										</li>
									)
								})}
							</ul>
						</div>
					</div>
					<div className="drink__thumb">
						{d.strDrinkThumb ? (
							<img src={d.strDrinkThumb} alt={d.strDrink ?? ''} loading="lazy" />
						) : null}
					</div>
				</div>
			))}
		</div>
	)
}
