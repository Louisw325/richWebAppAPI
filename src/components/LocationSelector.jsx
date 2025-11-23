import { useState } from 'react'
import './LocationSelector.css'

function LocationSelector({ selectedPark, onParkChange }) {
  const parks = [
    {
      id: 'dartmoor',
      name: 'Dartmoor National Park',
      description: 'Devon - 954 km² of moorland',
      rivers: ['River Dart', 'River Tavy', 'River Plym', 'East Okement']
    },
    {
      id: 'bodmin',
      name: 'Bodmin Moor',
      description: 'Cornwall - 208 km² of moorland',
      rivers: ['River Fowey', 'River Camel', 'River Lynher']
    }
  ]

  return (
    <section className="location-selector">
      <h2>Select National Park</h2>
      <div className="park-cards">
        {parks.map(park => (
          <div 
            key={park.id}
            className={`park-card ${selectedPark === park.id ? 'selected' : ''}`}
            onClick={() => onParkChange(park.id)}
          >
            <h3>{park.name}</h3>
            <p className="park-description">{park.description}</p>
            <div className="rivers-list">
              <strong>Major Rivers:</strong>
              <ul>
                {park.rivers.map(river => (
                  <li key={river}>{river}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default LocationSelector
