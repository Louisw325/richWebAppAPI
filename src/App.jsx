import { useState, useEffect } from 'react'
import './App.css'
import WaterQualityData from './components/WaterQualityData'
import FishSpecies from './components/FishSpecies'
import LocationSelector from './components/LocationSelector'
import StationSearch from './components/StationSearch'

function App() {
  const [selectedPark, setSelectedPark] = useState('dartmoor')
  const [selectedStation, setSelectedStation] = useState(null)
  const [showSpecies, setShowSpecies] = useState(false)

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>🐟 DEFRA Fish Population Monitor</h1>
          <p className="subtitle">Environment Agency Data for National Parks</p>
          <div className="classification-banner">UNCLASSIFIED - Public Environmental Data</div>
        </div>
      </header>

      <main className="main-content">
        <section className="intro-section">
          <h2>Welcome to the Fish Population Monitor</h2>
          <p>
            This application uses real-time data from the UK Environment Agency 
            (part of DEFRA) to monitor water quality and fish populations in 
            Dartmoor and Bodmin Moor National Parks.
          </p>
          <div className="info-cards">
            <div className="info-card">
              <h3>📊 Water Quality</h3>
              <p>Monitor real-time water quality measurements from Environment Agency stations</p>
            </div>
            <div className="info-card">
              <h3>🎣 Fish Species</h3>
              <p>View fish species data and population information for national park waters</p>
            </div>
            <div className="info-card">
              <h3>🗺️ Locations</h3>
              <p>Select different monitoring stations across Dartmoor and Bodmin Moor</p>
            </div>
          </div>
        </section>

        <LocationSelector 
          selectedPark={selectedPark} 
          onParkChange={setSelectedPark}
        />

        <StationSearch 
          selectedPark={selectedPark}
          onStationSelect={setSelectedStation}
        />

        {selectedStation && (
          <WaterQualityData 
            stationId={selectedStation.notation}
            stationName={selectedStation.label}
          />
        )}

        <div className="species-section">
          <button 
            className="toggle-species-btn"
            onClick={() => setShowSpecies(!showSpecies)}
          >
            {showSpecies ? 'Hide' : 'Show'} Fish Species Information
          </button>
          {showSpecies && <FishSpecies selectedPark={selectedPark} />}
        </div>

        <section className="about-section">
          <h3>About This Application</h3>
          <p>
            This application is built with React and connects to the UK Environment Agency's 
            real-time flood-monitoring API, which provides water quality and environmental data. 
            The data is publicly available and unclassified, used for educational and monitoring purposes.
          </p>
          <div className="tech-stack">
            <strong>Technologies Used:</strong> React, Vite, Environment Agency API
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 DEFRA Fish Population Monitor | Data Source: Environment Agency</p>
        <p className="disclaimer">
          This is an educational project using public environmental data. 
          Not affiliated with DEFRA or the Environment Agency.
        </p>
      </footer>
    </div>
  )
}

export default App
