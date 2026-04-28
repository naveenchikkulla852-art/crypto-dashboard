import { useState, useEffect } from 'react'

const API_URL = 'https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/6700d26f-7f30-458e-a1e0-ff17612b1d96_solution.json'

export function useSolutions() {
  const [solutions, setSolutions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    
    async function fetchSolutions() {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch(API_URL, { signal: controller.signal })
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
        const data = await res.json()
        setSolutions(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchSolutions()
    return () => controller.abort()
  }, [])

  return { solutions, loading, error }
}
