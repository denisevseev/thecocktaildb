import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { retry } from '@reduxjs/toolkit/query'

export type Drink = {
	idDrink: string
	strDrink: string
	strCategory: string | null
	strAlcoholic: string | null
	strGlass: string | null
	strInstructions: string | null
	strDrinkThumb: string | null
	[key: string]: unknown
}

export type SearchResponse = {
	drinks: Drink[] | null
}

const baseQuery = fetchBaseQuery({ baseUrl: 'https://www.thecocktaildb.com/api/json/v1/1/' })
const baseQueryWithRetry = retry(baseQuery, { maxRetries: 2 })

export const cocktailsApi = createApi({
	reducerPath: 'cocktailsApi',
	baseQuery: baseQueryWithRetry,
	endpoints: (builder) => ({
		search: builder.query<Drink[], string>({
			query: (code) => `search.php?s=${encodeURIComponent(code)}`,
			transformResponse: (response: SearchResponse) => response.drinks ?? [],
		}),
	}),
})

export const { useSearchQuery } = cocktailsApi

