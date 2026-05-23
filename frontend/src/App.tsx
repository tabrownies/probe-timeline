import { useState, useEffect } from 'react';
import Timeline from './Timeline';

function App() {
  const [probes, setProbes] = useState<any[]>([]);
  const [useGeneralLocations, setUseGeneralLocations] = useState(true);
  const [includeEarth, setIncludeEarth] = useState(false);
  const [includeMoon, setIncludeMoon] = useState(true);

  useEffect(() => {
    fetch('/probes.json')
      .then(res => res.json())
      .then(data => {
        if (data && data.probes) {
          setProbes(data.probes);
        }
      })
      .catch(err => console.error("Error loading probes data:", err));
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Solar System Exploration</h1>
        <p>A chronological map of humanity's journey into the cosmos</p>
      </header>

      <div className="controls">
        <button 
          className={`control-btn ${useGeneralLocations ? 'active' : ''}`}
          onClick={() => setUseGeneralLocations(true)}
        >
          General Locations
        </button>
        <button 
          className={`control-btn ${!useGeneralLocations ? 'active' : ''}`}
          onClick={() => setUseGeneralLocations(false)}
        >
          Specific Targets
        </button>
        
        <button 
          className={`control-btn ${includeEarth ? 'active' : ''}`}
          onClick={() => setIncludeEarth(!includeEarth)}
        >
          {includeEarth ? 'Earth Included' : 'Earth Hidden'}
        </button>

        <button 
          className={`control-btn ${includeMoon ? 'active' : ''}`}
          onClick={() => setIncludeMoon(!includeMoon)}
        >
          {includeMoon ? 'Moon Included' : 'Moon Hidden'}
        </button>
      </div>

      <main>
        {probes.length > 0 ? (
          <Timeline 
            probes={probes} 
            useGeneralLocations={useGeneralLocations} 
            includeEarth={includeEarth}
            includeMoon={includeMoon}
          />
        ) : (
          <div style={{ textAlign: 'center', marginTop: '4rem', color: '#94a3b8' }}>
            Loading timeline data...
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
