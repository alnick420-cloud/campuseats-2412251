import { useEffect, useState } from 'react'
import { subscribeToMenuByCategory } from '../services/vendors.js'

//Live menu for one vendor, filtered to one category chosen by the user.
//'All' means whole menu. Changing category tears down the old listener and starts a new query

export function useMenu(vendorId, category = 'All') {
    const [menu, setMenu] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!vendorId) return
        setLoading(true)
        setError(null)
        const unsubscribe = subscribeToMenuByCategory(
            vendorId,
            category,
            (data) => {setMenu(data); setLoading(false)},
            (err) => {setError(err.message); setLoading(false)},
        )
        return unsubscribe
    }, [vendorId, category])

    return { menu, loading, error}
}