import { useState, useEffect } from 'react'
import './StationSearch.css'

function StationSearch({ selectedPark, onStationSelect }) {
  const [stations, setStations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Search areas based on selected park
  const searchAreas = {
    dartmoor: ['Dart', 'Tavy', 'Plym', 'Okement', 'Devon'],
    bodmin: ['Fowey', 'Camel', 'Lynher', 'Cornwall']
  }

  useEffect(() => {
    fetchStations()
  }, [selectedPark])

  const fetchStations = async () => {
    setLoading(true)
    setError(null)
    
    try {
      // Using Environment Agency Real-time flood monitoring API
      const response = await fetch(
        'https://environment.data.gov.uk/flood-monitoring/id/stations?_limit=500'
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch stations')
      }
      
      const data = await response.json()
      
      // Filter stations based on selected park area
      const keywords = searchAreas[selectedPark]
      const filtered = data.items.filter(station => 
        keywords.some(keyword => 
          station.label?.toLowerCase().includes(keyword.toLowerCase()) ||
          station.riverName?.toLowerCase().includes(keyword.toLowerCase())
        )
      )
      
      setStations(filtered)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching stations:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredStations = stations.filter(station =>
    station.label?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    station.riverName?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <section className="station-search">
      <h2>Monitoring Stations</h2>
      
      <div className="search-box">
        <input 
          type="text"
          placeholder="Search by station or river name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button onClick={fetchStations} className="refresh-btn">
          🔄 Refresh Stations
        </button>
      </div>

      {loading && <div className="loading">Loading monitoring stations...</div>}
      {error && <div className="error">Error: {error}</div>}

      {!loading && filteredStations.length === 0 && (
        <div className="no-results">
          No monitoring stations found for this area. Try the other park or adjust your search.
        </div>
      )}

      <div className="stations-grid">
        {filteredStations.map(station => (
          <div 
            key={station.notation}
            className="station-card"
            onClick={() => onStationSelect(station)}
          >
            <h4>{station.label}</h4>
            {station.riverName && <p className="river-name">River: {station.riverName}</p>}
            {station.town && <p className="location">Location: {station.town}</p>}
            <button className="select-btn">View Data</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default StationSearch
