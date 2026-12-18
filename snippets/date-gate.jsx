// Shows content based on the reader's current date. Checked in the browser so
// the switch happens on time without rebuilding the site.
export const ShowUntil = ({ date, children }) => {
  const [isBefore, setIsBefore] = useState(null)
  useEffect(() => {
    setIsBefore(Date.now() < new Date(date).getTime())
  }, [date])
  return isBefore === true ? children : null
}

export const ShowFrom = ({ date, children }) => {
  const [isBefore, setIsBefore] = useState(null)
  useEffect(() => {
    setIsBefore(Date.now() < new Date(date).getTime())
  }, [date])
  return isBefore === false ? children : null
}
