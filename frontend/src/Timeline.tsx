import { useMemo, useState, useEffect } from 'react';

type Destination = { location: string; specific_target: string; date: string; is_gravity_assist?: boolean };
type Probe = { name: string; wikipediaUrl: string; origins: string[]; patch_url: string; destinations: Destination[] };

interface TimelineProps {
  probes: Probe[];
  useGeneralLocations: boolean;
  includeEarth: boolean;
  includeMoon: boolean;
}

// Order of general locations for the Y-axis
const GENERAL_LOCATIONS = [
  "Sun", "Mercury", "Venus", "Earth", "Moon", "Mars",
  "Asteroid", "Jupiter", "Saturn", "Uranus", "Neptune",
  "Pluto", "Comet", "Kuiper", "Interstellar"
];

const PRETTY_GENERAL_LOCATIONS: Record<string, string> = {
  "Sun": "Sun", "Mercury": "Mercury", "Venus": "Venus", "Earth": "Earth",
  "Moon": "Moon", "Mars": "Mars", "Asteroid": "Asteroid Belt",
  "Jupiter": "Jupiter", "Saturn": "Saturn", "Uranus": "Uranus",
  "Neptune": "Neptune", "Pluto": "Pluto", "Comet": "Other Objects",
  "Kuiper": "Kuiper Belt", "Interstellar": "Interstellar Space"
};

export default function Timeline({ probes, useGeneralLocations, includeEarth, includeMoon }: TimelineProps) {
  const [hoveredProbeName, setHoveredProbeName] = useState<string | null>(null);

  // Determine X and Y bounds, plotData points, and anti-collision offsets
  const { minYear, maxYear, yLabels, plotData, verticalOffsets } = useMemo(() => {
    let min = 2050;
    let max = 1950;
    
    const specificLocSet = new Set<string>();

    const points: Array<{ 
      probe: Probe; 
      dest: Destination; 
      yLabel: string; 
      yearFrac: number;
      year: number;
      month: number;
      day: number;
    }> = [];

    probes.forEach(probe => {
      probe.destinations?.forEach(dest => {
        if (!dest.date || dest.date === "1970-01-01") return;
        
        // Parse "YYYY-MM-DD"
        const parts = dest.date.split('-');
        const year = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const day = parseInt(parts[2], 10);
        if (!year) return;
        
        if (year < min) min = year;
        if (year > max) max = year;

        const genLoc = dest.location || "Unknown";
        
        // Skip Earth if not included
        if (!includeEarth && genLoc === "Earth") return;

        // Skip Moon if not included
        if (!includeMoon && genLoc === "Moon") return;

        const label = useGeneralLocations ? genLoc : dest.specific_target;
        if (!useGeneralLocations) specificLocSet.add(label);

        // Calculate fractional year for precise X positioning
        const yearFrac = year + (month - 1) / 12 + (day - 1) / 365;

        points.push({ probe, dest, yLabel: label, yearFrac, year, month, day });
      });
    });

    // Round bounds
    min = Math.floor(min / 5) * 5;
    max = Math.ceil(max / 5) * 5;
    if (max <= min) max = min + 10;

    // Map specific targets to their general location for logical sorting
    const specificToGeneral: Record<string, string> = {};
    points.forEach(pt => {
      specificToGeneral[pt.dest.specific_target] = pt.dest.location;
    });

    let labels: string[] = [];
    if (useGeneralLocations) {
      labels = GENERAL_LOCATIONS.filter(l => {
        if (!includeEarth && l === "Earth") return false;
        if (!includeMoon && l === "Moon") return false;
        // Only include rows that actually have probes
        return points.some(pt => pt.yLabel === l);
      });
    } else {
      labels = Array.from(specificLocSet).sort((a, b) => {
        const genA = specificToGeneral[a] || "Unknown";
        const genB = specificToGeneral[b] || "Unknown";
        
        const idxA = GENERAL_LOCATIONS.indexOf(genA);
        const idxB = GENERAL_LOCATIONS.indexOf(genB);
        
        if (idxA !== -1 && idxB !== -1) {
          if (idxA !== idxB) {
            return idxA - idxB;
          }
        } else if (idxA !== -1) {
          return -1;
        } else if (idxB !== -1) {
          return 1;
        }
        return a.localeCompare(b);
      });
    }

    // --- GREEDY VERTICAL LANE-ASSIGNMENT ANTI-COLLISION STAGGERING ALGORITHM ---
    const rowPoints: Record<string, typeof points> = {};
    labels.forEach(l => {
      rowPoints[l] = [];
    });
    points.forEach(pt => {
      if (rowPoints[pt.yLabel]) {
        rowPoints[pt.yLabel].push(pt);
      }
    });

    const offsets: Record<string, number> = {};
    const iconDiameter = 46; // 40px icon + 6px buffer spacing

    labels.forEach(label => {
      const pts = rowPoints[label] || [];
      // Sort chronologically
      const sortedPts = [...pts].sort((a, b) => a.yearFrac - b.yearFrac);
      
      // Each index represents a vertical lane holding the last placed X coordinate in it
      const laneLastX: number[] = [];
      
      sortedPts.forEach(pt => {
        const x = (pt.yearFrac - min) * 100;
        
        let assignedLane = 0;
        while (true) {
          if (assignedLane >= laneLastX.length) {
            // Create a new vertical lane
            laneLastX.push(x);
            break;
          } else {
            const lastX = laneLastX[assignedLane];
            if (x - lastX >= iconDiameter) {
              // No collision in this lane, place here and update
              laneLastX[assignedLane] = x;
              break;
            } else {
              // Collision, check the next lane
              assignedLane++;
            }
          }
        }
        
        // Map lane to Y offset in pixels relative to center:
        // Lane 0: 0px
        // Lane 1: -16px (up)
        // Lane 2: +16px (down)
        // Lane 3: -32px (up level 2)
        // Lane 4: +32px (down level 2)
        let offset = 0;
        if (assignedLane > 0) {
          const sign = assignedLane % 2 === 1 ? -1 : 1;
          const level = Math.ceil(assignedLane / 2);
          offset = sign * level * 42; // Spacing of 42px vertically ensures round 40px icons do not overlap stacked
        }
        
        const key = `${pt.probe.name}-${pt.dest.specific_target}-${pt.dest.date}`;
        offsets[key] = offset;
      });
    });

    return { minYear: min, maxYear: max, yLabels: labels, plotData: points, verticalOffsets: offsets };
  }, [probes, useGeneralLocations, includeEarth, includeMoon]);

  // Measure available height in the window to fit exactly
  const [windowHeight, setWindowHeight] = useState(typeof window !== 'undefined' ? window.innerHeight : 800);

  useEffect(() => {
    const handleResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const yearsSpan = maxYear - minYear;
  // 100px per year for the grid
  const gridWidth = Math.max(1200, yearsSpan * 100);
  
  // Available height for the timeline grid
  const availableHeight = Math.max(350, windowHeight - 160);
  
  // Set stable height per row (min 130px to comfortably fit vertical staggering lanes without any overlap)
  const rowHeight = Math.max(130, availableHeight / yLabels.length);
  const gridHeight = rowHeight * yLabels.length;

  // Extract probe trajectories for connecting SVG paths
  const trajectories = useMemo(() => {
    const groups: Record<string, typeof plotData> = {};
    plotData.forEach(pt => {
      const pName = pt.probe.name;
      if (!groups[pName]) {
        groups[pName] = [];
      }
      groups[pName].push(pt);
    });

    const paths: Array<{
      probeName: string;
      points: Array<{ x: number; y: number; yLabel: string; date: string; spec: string }>;
    }> = [];

    Object.entries(groups).forEach(([probeName, pts]) => {
      if (pts.length < 2) return;
      
      // Sort chronologically
      const sortedPts = [...pts].sort((a, b) => a.yearFrac - b.yearFrac);
      const points: Array<{ x: number; y: number; yLabel: string; date: string; spec: string }> = [];
      
      sortedPts.forEach(pt => {
        const yIndex = yLabels.indexOf(pt.yLabel);
        if (yIndex !== -1) {
          const x = (pt.yearFrac - minYear) * 100;
          
          // Get the exact vertical staggering offset for this specific node
          const key = `${pt.probe.name}-${pt.dest.specific_target}-${pt.dest.date}`;
          const vOffset = verticalOffsets[key] || 0;
          const y = (yIndex * rowHeight) + (rowHeight / 2) + vOffset;
          
          points.push({ x, y, yLabel: pt.yLabel, date: pt.dest.date, spec: pt.dest.specific_target });
        }
      });

      if (points.length >= 2) {
        paths.push({ probeName, points });
      }
    });

    return paths;
  }, [plotData, yLabels, minYear, rowHeight, verticalOffsets]);

  return (
    <div className="timeline-container">
      <div className="timeline-grid" style={{ width: gridWidth, height: gridHeight, backgroundSize: `100% ${rowHeight}px, 100px 100%` }}>
        
        {/* Y Axis Labels */}
        <div className="y-axis-labels">
          {yLabels.map((label, i) => (
            <div key={i} className="y-label" style={{ height: rowHeight }}>
              {PRETTY_GENERAL_LOCATIONS[label] || label}
            </div>
          ))}
        </div>

        {/* Plot Area */}
        <div className="plot-area">
          
          {/* SVG Trajectory Lines Overlay */}
          <svg
            className="timeline-trajectories-svg"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 1
            }}
          >
            <defs>
              <marker
                id="space-arrow"
                viewBox="0 0 10 10"
                refX="17" // offset from node center to sit at the edge of the 40px (r=20px) patch circle
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#00e5ff" />
              </marker>
              <marker
                id="space-arrow-inactive"
                viewBox="0 0 10 10"
                refX="17"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="rgba(56, 189, 248, 0.45)" />
              </marker>
              
              <filter id="neon-glow" filterUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {trajectories.map((traj, idx) => {
              const isHovered = hoveredProbeName === traj.probeName;
              const isAnyHovered = hoveredProbeName !== null;
              
              const strokeColor = isHovered 
                ? "#00e5ff" 
                : (isAnyHovered ? "rgba(255, 255, 255, 0.15)" : "rgba(56, 189, 248, 0.55)");
                
              const strokeWidth = isHovered ? 3 : 1.5;
              const filter = isHovered ? "url(#neon-glow)" : "none";
              const marker = isHovered ? "url(#space-arrow)" : (isAnyHovered ? "none" : "url(#space-arrow-inactive)");
              const strokeDash = isHovered ? "none" : "5, 5";
              const opacity = isHovered ? 1 : (isAnyHovered ? 0.45 : 0.9);

              // Construct path string
              let d = "";
              traj.points.forEach((pt, pIdx) => {
                if (pIdx === 0) d += `M ${pt.x} ${pt.y}`;
                else d += ` L ${pt.x} ${pt.y}`;
              });

              return (
                <path
                  key={idx}
                  d={d}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDash}
                  filter={filter}
                  markerEnd={marker}
                  opacity={opacity}
                  style={{
                    transition: 'stroke 0.25s ease, stroke-width 0.25s ease, opacity 0.25s ease'
                  }}
                />
              );
            })}
          </svg>

          {plotData.map((pt, i) => {
            const yIndex = yLabels.indexOf(pt.yLabel);
            if (yIndex === -1) return null;

            // X offset: 100px per year. Calculate from minYear
            const xOffset = (pt.yearFrac - minYear) * 100;
            
            // Y offset: center of the row + vertical staggering offset
            const key = `${pt.probe.name}-${pt.dest.specific_target}-${pt.dest.date}`;
            const vOffset = verticalOffsets[key] || 0;
            const yOffset = (yIndex * rowHeight) + (rowHeight / 2) + vOffset;
            
            const isHighlighted = hoveredProbeName === pt.probe.name;

            return (
              <div 
                key={i} 
                className={`probe-patch ${isHighlighted ? 'probe-patch-highlight' : ''}`} 
                style={{ 
                  left: `${xOffset}px`, 
                  top: `${yOffset}px`,
                  backgroundImage: pt.probe.patch_url ? `url(${pt.probe.patch_url})` : 'none',
                  zIndex: isHighlighted ? 150 : 10
                }}
                onMouseEnter={() => setHoveredProbeName(pt.probe.name)}
                onMouseLeave={() => setHoveredProbeName(null)}
              >
                {!pt.probe.patch_url && <div style={{width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'10px'}}>{pt.probe.name.substring(0,1)}</div>}
                
                <div className={`tooltip ${yIndex < yLabels.length / 2 ? 'tooltip-below' : 'tooltip-above'}`}>
                  <h3>{pt.probe.name}</h3>
                  <p><strong>Destination:</strong> {pt.dest.specific_target}</p>
                  <p><strong>Date:</strong> {pt.dest.date}</p>
                  <p><strong>Origins:</strong> {pt.probe.origins?.join(', ')}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* X Axis Labels */}
      <div className="x-axis-labels" style={{ width: gridWidth + 150 }}>
        <div className="x-axis-spacer" />
        {Array.from({length: yearsSpan + 1}).map((_, i) => {
          const year = minYear + i;
          return (
            <div key={i} className="x-label" style={{ visibility: year % 5 === 0 ? 'visible' : 'hidden' }}>
              {year}
            </div>
          );
        })}
      </div>
    </div>
  );
}
