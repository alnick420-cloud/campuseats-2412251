import { describe, it, expect } from 'vitest'
import { validateCheckout } from '../validation.js'
import { filterMenuByCategory, getCategories } from '../features.js'

const menu =[
    {id: 'm1', name: 'Nasi Goreng', category:'Rice'},
    {id: 'm2', name: 'Nasi Lemak Ayam', category:'Rice'},
    {id: 'm3', name: 'Teh Tarik Mamak', category: 'Drinks'}
]

describe('filterMenuByCategory', () => {
    it('returns only items in one category', () => {
        const result = filterMenuByCategory(menu, 'Rice')
        expect(result).toHaveLength(2)
        expect(result.every((i) => i.category === 'Rice')).toBe(true)
    })

    it('returns everything for "All"', () => {
        expect(filterMenuByCategory(menu, 'All')).toEqual(menu)
    })

    it('returns an empty array for category that does not exist', () => {
        expect(filterMenuByCategory(menu, 'Desserts')).toEqual([])
    })

    describe('getCategories', () => {
        it('starts with "All" and lists unique categories', () => {
            expect(getCategories(menu)).toEqual(['All', 'Rice', 'Drinks'])
        })
    })
})