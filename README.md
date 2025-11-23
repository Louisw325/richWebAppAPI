# DEFRA Fish Population Monitor

A React-based web application for monitoring fish populations and water quality in Dartmoor and Bodmin Moor National Parks using UK Environment Agency API data.

## Features

- 🌊 **Real-time Water Quality Data** - Live data from Environment Agency monitoring stations
- 🐟 **Fish Species Information** - Educational data on native and migratory fish species
- 🗺️ **Multiple Locations** - Monitor different stations across Dartmoor and Bodmin Moor
- 📊 **Interactive API Calls** - Search stations, filter time ranges, refresh data
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile devices
- ✅ **Unclassified** - Uses only public environmental data

## Government API

This application connects to the **UK Environment Agency Real-Time Flood Monitoring API**:
- **API**: https://environment.data.gov.uk/flood-monitoring/doc/reference
- **Type**: Open Government License (OGL)
- **Data**: Water levels, monitoring stations, real-time measurements
- **No API Key Required** - Public access

## Technologies Used

- **React 18** - UI Framework
- **Vite** - Build tool and dev server
- **CSS3** - Responsive styling
- **Environment Agency API** - Government data source

## Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR-USERNAME/defra-fish-monitor.git
cd defra-fish-monitor
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
defra-fish-monitor/
├── src/
│   ├── components/
│   │   ├── LocationSelector.jsx    # Park selection
│   │   ├── StationSearch.jsx       # Monitoring station search
│   │   ├── WaterQualityData.jsx    # Real-time water data
│   │   └── FishSpecies.jsx         # Fish species information
│   ├── App.jsx                      # Main application
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## API Interactions

The app allows users to:
- ✅ Search for monitoring stations by location
- ✅ Select different national parks (Dartmoor/Bodmin Moor)
- ✅ Filter data by time range (today, week, month)
- ✅ Refresh data with real-time API calls
- ✅ View detailed water quality measurements
- ✅ Browse fish species by location

## Deployment

This app is configured for GitHub Pages deployment:

```bash
npm run build
# Deploy the dist folder to GitHub Pages
```

## License

Educational project - Open Source

## Data Attribution

Water quality data provided by the UK Environment Agency under the Open Government License.
