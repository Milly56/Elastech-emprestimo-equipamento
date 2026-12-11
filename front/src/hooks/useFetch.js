import { useCallback, useEffect, useState } from 'react'

export default function useFetch(request, dependencies = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(Boolean(request))
  const [error, setError] = useState(null)
  const [reloadCounter, setReloadCounter] = useState(0)

  const reload = useCallback(() => {
    setReloadCounter((counter) => counter + 1)
  }, [])

  useEffect(() => {
    let active = true
    if (!request) {
      setLoading(false)
      return () => {
        active = false
      }
    }

    setLoading(true)
    setError(null)
    request()
      .then((result) => {
        if (active) setData(result)
      })
      .catch((requestError) => {
        if (active) setError(requestError)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
    // The request and its explicit dependencies describe when data is fetched.
  }, [...dependencies, reloadCounter])

  return { data, loading, error, reload }
}
