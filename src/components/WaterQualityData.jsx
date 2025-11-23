import { useState, useEffect } from 'react'
import './WaterQualityData.css'

function WaterQualityData({ stationId, stationName }) {
  const [measurements, setMeasurements] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [timeRange, setTimeRange] = useState('today')

  useEffect(() => {
    if (stationId) {
      fetchMeasurements()
    }
  }, [stationId, timeRange])

  const fetchMeasurements = async () => {
    setLoading(true)
    setError(null)
    
    try {
      // Get time range
      const since = getTimeRangeParam()
      
      // Fetch measurements for this station
      const response = await fetch(
        `https://environment.data.gov.uk/flood-monitoring/id/stations/${stationId}/readings?${since}_sorted`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch measurements')
      }
      
      const data = await response.json()
      setMeasurements(data.items || [])
    } catch (err) {
      setError(err.message)
      console.error('Error fetching measurements:', err)
    } finally {
      setLoading(false)
    }
  }

  const getTimeRangeParam = () => {
    const now = new Date()
    switch(timeRange) {
      case 'today':
        return `since=${now.toISOString().split('T')[0]}&`
      case 'week':
        const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000)
        return `since=${weekAgo.toISOString().split('T')[0]}&`
      case 'month':
        const monthAgo = new Date(now - 30 * 24 * 60 * 60 * 1000)
        return `since=${monthAgo.toISOString().split('T')[0]}&`
      default:
        return ''
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-GB')
  }

  return (
    <section className="water-quality">
      <h2>Water Quality Data - {stationName}</h2>
      
      <div className="controls">
        <label>
          Time Range:
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
            <option value="today">Today</option>
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
          </select>
        </label>
        <button onClick={fetchMeasurements} className="refresh-btn">
          🔄 Refresh Data
        </button>
      </div>

      {loading && <div className="loading">Loading water quality data...</div>}
      {error && <div className="error">Error: {error}</div>}

      {!loading && measurements.length === 0 && (
        <div className="no-data">No recent measurements available for this station.</div>
      )}

      {measurements.length > 0 && (
        <div className="measurements-container">
          <div className="latest-reading">
            <h3>Latest Reading</h3>
            <div className="reading-card highlight">
              <p className="value">{measurements[0].value} {measurements[0].measure?.unitName || 'm'}</p>
              <p className="parameter">{measurements[0].measure?.parameter || 'Water Level'}</p>
              <p className="timestamp">{formatDate(measurements[0].dateTime)}</p>
            </div>
          </div>

          <div className="readings-table">
            <h3>Recent Readings ({measurements.length} total)</h3>
            <table>
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Parameter</th>
                  <th>Value</th>
                  <th>Unit</th>
                </tr>
              </thead>
              <tbody>
                {measurements.slice(0, 10).map((reading, index) => (
                  <tr key={index}>
                    <td>{formatDate(reading.dateTime)}</td>
                    <td>{reading.measure?.parameter || 'Water Level'}</td>
                    <td className="value-cell">{reading.value}</td>
                    <td>{reading.measure?.unitName || 'm'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="statistics">
            <h3>Statistics</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-label">Average</span>
                <span className="stat-value">
                  {(measurements.reduce((sum, m) => sum + parseFloat(m.value), 0) / measurements.length).toFixed(2)}
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Maximum</span>
                <span className="stat-value">
                  {Math.max(...measurements.map(m => parseFloat(m.value))).toFixed(2)}
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Minimum</span>
                <span className="stat-value">
                  {Math.min(...measurements.map(m => parseFloat(m.value))).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default WaterQualityData
