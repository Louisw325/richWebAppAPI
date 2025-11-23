import { useState } from 'react'
import './FishSpecies.css'

function FishSpecies({ selectedPark }) {
  // Fish species data for the national parks (educational/unclassified information)
  const fishData = {
    dartmoor: [
      {
        name: 'Brown Trout',
        scientificName: 'Salmo trutta',
        status: 'Common',
        habitat: 'Fast-flowing streams and rivers',
        description: 'Native species found throughout Dartmoor rivers',
        conservation: 'Least Concern',
        imageIcon: '🐟'
      },
      {
        name: 'Atlantic Salmon',
        scientificName: 'Salmo salar',
        status: 'Present',
        habitat: 'Rivers with good water quality',
        description: 'Migratory species found in River Dart and River Tavy',
        conservation: 'Vulnerable',
        imageIcon: '🐠'
      },
      {
        name: 'European Eel',
        scientificName: 'Anguilla anguilla',
        status: 'Declining',
        habitat: 'Rivers and streams',
        description: 'Migratory species, declining population',
        conservation: 'Critically Endangered',
        imageIcon: '🦎'
      },
      {
        name: 'Bullhead',
        scientificName: 'Cottus gobio',
        status: 'Common',
        habitat: 'Rocky streams',
        description: 'Small bottom-dwelling fish',
        conservation: 'Least Concern',
        imageIcon: '🐡'
      },
      {
        name: 'Stone Loach',
        scientificName: 'Barbatula barbatula',
        status: 'Common',
        habitat: 'Clean, well-oxygenated streams',
        description: 'Indicator of good water quality',
        conservation: 'Least Concern',
        imageIcon: '🐟'
      }
    ],
    bodmin: [
      {
        name: 'Brown Trout',
        scientificName: 'Salmo trutta',
        status: 'Common',
        habitat: 'Rivers and streams',
        description: 'Prevalent in River Fowey and tributaries',
        conservation: 'Least Concern',
        imageIcon: '🐟'
      },
      {
        name: 'Sea Trout',
        scientificName: 'Salmo trutta (anadromous)',
        status: 'Present',
        habitat: 'Rivers with sea access',
        description: 'Migratory form of brown trout',
        conservation: 'Least Concern',
        imageIcon: '🐠'
      },
      {
        name: 'Atlantic Salmon',
        scientificName: 'Salmo salar',
        status: 'Rare',
        habitat: 'River Camel and Fowey',
        description: 'Small populations remain',
        conservation: 'Vulnerable',
        imageIcon: '🐠'
      },
      {
        name: 'Minnow',
        scientificName: 'Phoxinus phoxinus',
        status: 'Common',
        habitat: 'Shallow streams',
        description: 'Small schooling fish',
        conservation: 'Least Concern',
        imageIcon: '🐟'
      },
      {
        name: 'Three-spined Stickleback',
        scientificName: 'Gasterosteus aculeatus',
        status: 'Common',
        habitat: 'Various water bodies',
        description: 'Adaptable small fish',
        conservation: 'Least Concern',
        imageIcon: '🐡'
      }
    ]
  }

  const [selectedSpecies, setSelectedSpecies] = useState(null)

  const currentFish = fishData[selectedPark] || fishData.dartmoor

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'common': return '#4CAF50'
      case 'present': return '#2196F3'
      case 'declining': return '#FF9800'
      case 'rare': return '#f44336'
      default: return '#999'
    }
  }

  const getConservationColor = (status) => {
    switch(status.toLowerCase()) {
      case 'least concern': return '#4CAF50'
      case 'vulnerable': return '#FF9800'
      case 'critically endangered': return '#f44336'
      default: return '#999'
    }
  }

  return (
    <section className="fish-species">
      <h2>Fish Species - {selectedPark === 'dartmoor' ? 'Dartmoor' : 'Bodmin Moor'}</h2>
      <p className="section-intro">
        Native and migratory fish species found in the rivers and streams of this national park.
        Data compiled from Environment Agency surveys and conservation records.
      </p>

      <div className="species-grid">
        {currentFish.map((fish, index) => (
          <div 
            key={index} 
            className={`species-card ${selectedSpecies === fish ? 'expanded' : ''}`}
            onClick={() => setSelectedSpecies(selectedSpecies === fish ? null : fish)}
          >
            <div className="species-icon">{fish.imageIcon}</div>
            <h3>{fish.name}</h3>
            <p className="scientific-name">{fish.scientificName}</p>
            <div className="status-badges">
              <span 
                className="status-badge"
                style={{ backgroundColor: getStatusColor(fish.status) }}
              >
                {fish.status}
              </span>
              <span 
                className="conservation-badge"
                style={{ backgroundColor: getConservationColor(fish.conservation) }}
              >
                {fish.conservation}
              </span>
            </div>
            
            {selectedSpecies === fish && (
              <div className="species-details">
                <p><strong>Habitat:</strong> {fish.habitat}</p>
                <p><strong>Description:</strong> {fish.description}</p>
                <p><strong>Conservation Status:</strong> {fish.conservation}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="conservation-info">
        <h3>Conservation Note</h3>
        <p>
          Fish populations are monitored by the Environment Agency as indicators of 
          ecosystem health. Water quality, habitat availability, and migration routes 
          are critical factors affecting these species.
        </p>
      </div>
    </section>
  )
}

export default FishSpecies
