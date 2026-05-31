import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  GitFork,
  Database as DbIcon,
  PlayCircle,
  ShieldCheck,
  Award,
  Compass,
  Truck,
  CloudRain,
  Server,
  Smartphone,
  Monitor,
  Wifi,
  DownloadCloud,
  Info,
  Lock,
  Bell,
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
  MapPin,
  Calendar,
  Milestone,
  Users,
  User,
  Activity,
  Globe,
  Sliders,
  ShieldAlert,
  Terminal,
  ChevronDown,
  Smile,
  Building,
  CheckCircle,
  Expand,
  CreditCard,
  Brain,
  Library,
  Link as LinkIcon,
  FileText,
  Send,
  Pause,
  Play,
  RefreshCw,
  TrafficCone,
  WifiOff,
  AlertOctagon,
  ChevronLeft,
  Signal,
  Battery,
  HardDrive
} from 'lucide-react';

/* ==========================================================================
   TECHNICAL ARCHITECTURE NODE INFORMATION
   ========================================================================== */
const ARCHITECTURE_NODES = {
  'weather-feeds': {
    type: 'DATA SOURCE',
    title: 'Traffic & Weather Feeds API',
    desc: 'Ingests regional rain intensities, visibility metrics, and heavy traffic delays from government/public APIs to dynamically scale arrival calculations.',
    api: 'GET /api/v1/feeds/weather',
    apiDesc: 'Polls meteorology reports and feeds speed coefficients to the ETA engine.',
    specs: [
      'Re-evaluated every 5 minutes automatically',
      'In-memory Redis cache backend with 10-minute TTL',
      'Integrated XML/JSON parsing middleware'
    ],
    schema: {
      rainIntensity: 'moderate',
      visibilityKm: 4.5,
      speedFactor: 0.85,
      timestamp: '2026-05-31T22:36:33Z'
    }
  },
  'operator-systems': {
    type: 'DATA SOURCE',
    title: 'State Operator Dispatch Systems',
    desc: 'Core operational system where route managers allocate buses, schedule shifts, adjust timings, and register active drivers for daily rotations.',
    api: 'POST /api/v1/operator/schedule',
    apiDesc: 'Allows dispatcher managers to push structured daily routes and timetables.',
    specs: [
      'Encrypted IPSec VPN connection pipeline',
      'Supports high-priority dispatcher schedule overrides',
      'Automated driver assignment triggers'
    ],
    schema: {
      routeId: 101,
      assignedBusId: 'PB-10-H-1928',
      driverId: 204,
      departureTime: '06:30:00'
    }
  },
  'gps-devices': {
    type: 'DATA SOURCE',
    title: 'On-Bus IoT Telemetry Sensors',
    desc: 'On-board low-cost GSM and GPS hardware that continuously broadcasts longitude, latitude, instant speed, and heading telemetry.',
    api: 'POST /api/v1/telemetry/gps',
    apiDesc: 'Rapid coordinate ingestion endpoint optimized for high frequency MQTT streams.',
    specs: [
      'Streams coordinates every 10 seconds over lightweight UDP',
      'Failsafe GSM SMS fallback triggers when GPRS data drops',
      'Sub-50 byte compressed binary payload format'
    ],
    schema: {
      vehicleId: 'PB-11-F-3388',
      lat: 30.3402,
      lon: 76.3875,
      speed: 40.0,
      timestamp: '2026-05-31T22:36:34Z'
    }
  },
  'offline-db': {
    type: 'DATA SOURCE',
    title: 'Depot Offline Route Database',
    desc: 'Compressed local SQL dictionary compiled and stored directly within the client app cache, providing fallback schedules, stops database, and pre-computed ETAs.',
    api: 'GET /api/v1/offline/schedule.db',
    apiDesc: 'Downloads the compressed binary SQLite schedule package.',
    specs: [
      'Highly compressed dictionary file (< 2.5MB total size)',
      'Automated incremental updates over Wi-Fi when buses enter depot terminals',
      'Instant query local fallback when 4G network drops to 0%'
    ],
    schema: {
      dbVersion: '1.0.4',
      lastUpdated: '2026-05-28',
      routesCount: 42,
      stopsCount: 380
    }
  },
  'cloud-store': {
    type: 'CORE PLATFORM',
    title: 'Cloud Data Storage & Sync Engine',
    desc: 'Central high-throughput time-series event store and document database. Captures vehicle telemetry, manages active trip sessions, and replicates states to consumers.',
    api: 'POST /api/v1/sync/reconnect',
    apiDesc: 'Buffers and syncs offline commuter incidents and driver telemetry logs upon reconnection.',
    specs: [
      'Dual MongoDB and Redis in-memory architecture',
      'Handles 10,000+ simultaneous read/write updates per second',
      'Highly replicated databases across regional cloud zones'
    ],
    schema: {
      syncStatus: 'complete',
      recordsIngested: 14,
      targetTable: 'GPS_LOCATIONS',
      timestamp: '2026-05-31T22:36:35Z'
    }
  },
  'eta-engine': {
    type: 'CORE PLATFORM',
    title: 'ETA & Routing Engine',
    desc: 'The brain of the platform. Dynamically calculates estimated arrival times by matching real-time GPS locations against timetables, historical dwell delays, and weather metrics.',
    api: 'GET /api/v1/eta/calculate',
    apiDesc: 'Fetches dynamic arrival estimations for a specific route stop.',
    specs: [
      'Proprietary Kalman filtering filters out signal reflections',
      'Integrates live street speed levels from weather/traffic inputs',
      'Yields a highly reliable 94% average countdown accuracy'
    ],
    schema: {
      routeId: 101,
      stopId: 5,
      calculatedEtaMin: 6,
      confidence: 0.94,
      isDelayed: false
    }
  },
  'notify-module': {
    type: 'CORE PLATFORM',
    title: 'Notification & SOS Emergency Module',
    desc: 'Manages urgent transactional alerts. Translates app SOS alerts to physical dispatch screens, and translates offline incoming SMS queries into readable database responses.',
    api: 'POST /api/v1/emergency/sos',
    apiDesc: 'Triggers active emergency dispatch dashboard panels and logs critical incident reports.',
    specs: [
      'Direct pipeline routing to municipal operator dashboards in <2 seconds',
      'Automated cellular SMS push backup queues',
      'Integrated logging of emergency timestamps and GPS histories'
    ],
    schema: {
      alertId: 'SOS-9912',
      vehicleId: 'PB-11-F-3388',
      commuterPhone: '+91-98765-43210',
      coordinates: [30.3402, 76.3875]
    }
  },
  'commuter-app': {
    type: 'USER ROLE',
    title: 'Commuter App Interface',
    desc: 'Highly responsive consumer mobile app built for Android and iOS. Features real-time tracking maps, live countdown ETAs, carbon footprint rankings, and SMS-only navigation tools.',
    api: 'GET /api/v1/commuter/dashboard',
    apiDesc: 'Fetches active user details, carbon emission savings, and pinned bookmarked routes.',
    specs: [
      'Optimized lightweight design matching low bandwidth 3G networks',
      'Local caching layers enable browsing route tables completely offline',
      'Built-in Sadda Green eco-rewards gaming widget'
    ],
    schema: {
      commuterName: 'Quantum Commuter',
      carbonPoints: 140,
      savedCo2Kg: 42.8,
      favoriteRoutes: [101, 103]
    }
  },
  'driver-app': {
    type: 'USER ROLE',
    title: 'Driver Console Terminal',
    desc: 'Lightweight mobile driver screen mounted in buses. Automates GPS telemetry feeds, reports route accidents/blocks, and receives text dispatches from administrators.',
    api: 'POST /api/v1/driver/delay',
    apiDesc: 'Allows quick reporting of traffic blocks and estimated delays.',
    specs: [
      'Simple two-tap large target layout to prevent eyes-off-road hazards',
      'SQLite offline queue buffers telemetry packets during cell dropouts',
      'Automatic shift start and stop geo-fencing routines'
    ],
    schema: {
      driverId: 204,
      status: 'delayed',
      reason: 'traffic',
      estimatedDelayMin: 15,
      timestamp: '2026-05-31T22:36:34Z'
    }
  },
  'operator-dashboard': {
    type: 'USER ROLE',
    title: 'Operator Fleet Monitoring Console',
    desc: 'Comprehensive administrative dashboard displaying live fleet tables, active delays, operational vehicle reports, and immediate flash alarms for SOS triggers.',
    api: 'GET /api/v1/operator/fleet',
    apiDesc: 'Aggregates vehicle telemetry and operational alert states for control desks.',
    specs: [
      'Instant coordinate streaming utilizing full WebSockets protocols',
      'Audible alarm alerts for dispatcher panic triggers',
      'Interactive reroute tool automatically dispatches alerts to drivers'
    ],
    schema: {
      activeBusesCount: 24,
      delayedBusesCount: 3,
      unresolvedAlarms: 1,
      networkState: 'healthy'
    }
  },
  'network-layer': {
    type: 'RESILIENCE LAYER',
    title: 'Mobile / IoT Networks & SMS Gateway',
    desc: 'Robust dual-channel telecom bridge. Streams massive telemetry updates over cellular networks and switches down to low-bandwidth 2G GSM channels for text alerts when 4G drops.',
    api: 'POST /api/v1/gateway/sms',
    apiDesc: 'Encodes database replies into tight 160-character cellular SMS envelopes.',
    specs: [
      'Multi-carrier redundant network routing hubs',
      'Failsafe GSM text protocol downscaling when data signals fail',
      'Encrypted end-to-end cellular SMS channel integrations'
    ],
    schema: {
      carrier: 'Jio-Airtel-Hybrid',
      uplinkStatus: 'connected',
      smsFallbackGateway: '+91-1900555',
      pendingSmsCount: 0
    }
  },
  'commuter-cache': {
    type: 'RESILIENCE LAYER',
    title: 'Commuter Local Offline Cache',
    desc: 'Local mobile cache database stored client-side. Caches search histories, static timetables, stops lists, and carbon scores to maintain operation during signal blackouts.',
    api: 'LOCAL_READ: indexdb://schedules',
    apiDesc: 'Direct client-side lookup that completely bypasses cloud networks.',
    specs: [
      'Saves schedules inside isolated in-browser IndexDB database',
      'Zero network access required to inspect baseline bus timetables',
      'Incremental cache updates synchronizing in background on signal recovery'
    ],
    schema: {
      cachedRoutes: [101, 102],
      lastCacheSync: '2026-05-31T22:00:00Z',
      cachedStopsCount: 24
    }
  },
  'driver-cache': {
    type: 'RESILIENCE LAYER',
    title: 'Driver Telemetry Offline Store',
    desc: 'Local SQLite3 queue stored in the driver IoT hardware buffer. Records GPS logs during extended cell dropouts, preventing packet loss on rural routes.',
    api: 'LOCAL_WRITE: SQLite3/telemetry.db',
    apiDesc: 'Buffers streams locally during HTTP request timeouts.',
    specs: [
      'Buffer storage holds up to 48 hours of dense telemetry history',
      'Automated background push triggers immediately when GSM cell connects',
      'Robust First-In First-Out data management logic'
    ],
    schema: {
      bufferedPacketsCount: 14,
      networkState: 'offline',
      maxBufferSizePackets: 10000
    }
  }
};

/* ==========================================================================
   DATABASE SCHEMA DETAILS & SQL SCENARIOS
   ========================================================================== */
const DATABASE_SCENARIOS = {
  'live-eta': {
    title: 'Get Live ETA for Route Stop',
    explanation: 'Combines real-time telemetry from ETA_CALCULATIONS with static details from BUSES and BUS_STOPS to deliver dynamic arrival estimations.',
    sql: `SELECT e.CalculatedETA, b.LicensePlate, s.StopName, e.ConfidenceLevel
FROM ETA_CALCULATIONS e
JOIN BUSES b ON e.BusID = b.VehicleID
JOIN BUS_STOPS s ON e.StopID = s.StopID
WHERE b.CurrentRouteID = 101
ORDER BY e.Timestamp DESC LIMIT 1;`,
    joinPath: ['BUSES', 'ETA_CALCULATIONS', 'BUS_STOPS']
  },
  'carbon-leaderboard': {
    title: 'Fetch Eco-Leaderboard',
    explanation: 'Queries USERS database sorted by Sadda Green carbon scores to output community offsets and reward rankings.',
    sql: `SELECT Username, Phone, UserType, PasswordHash /* points mapped from Sadda Green database */
FROM USERS
WHERE UserType = 'Commuter'
ORDER BY Phone DESC /* Order mapped to point indexes */
LIMIT 3;`,
    joinPath: ['USERS']
  },
  'driver-schedules': {
    title: 'Active Shift Dispatch Query',
    explanation: 'Joins DRIVERS table with operational TRIPS, BUSES, and ROUTES to map active shifts and route assignments in the field.',
    sql: `SELECT d.Name AS DriverName, b.LicensePlate, r.RouteName, t.ActualStartTime
FROM TRIPS t
JOIN DRIVERS d ON t.DriverID = d.DriverID
JOIN BUSES b ON t.BusID = b.VehicleID
JOIN ROUTES r ON t.RouteID = r.RouteID
WHERE b.Status = 'Active'
ORDER BY t.ActualStartTime ASC;`,
    joinPath: ['DRIVERS', 'TRIPS', 'BUSES', 'ROUTES']
  },
  'offline-sms': {
    title: 'SMS Query Fallback logs',
    explanation: 'Tracks incoming SMS logs from SMS_QUERIES to handle offline gateway responses and map text schedules.',
    sql: `SELECT PhoneNumber, QueryText, Timestamp
FROM SMS_QUERIES
WHERE Timestamp > DATE_SUB(NOW(), INTERVAL 1 HOUR)
ORDER BY Timestamp DESC;`,
    joinPath: ['SMS_QUERIES']
  }
};

/* ==========================================================================
   SIMULATOR PATH DATA (PATIALA CITY MAP CIRCUITS)
   ========================================================================== */
const MAP_ROUTES = {
  101: {
    name: 'Route 101 (Patiala Terminal ➔ Punjabi Uni)',
    stops: [
      { name: 'Patiala Terminal', x: 80, y: 100 },
      { name: 'Tripuri Chowk', x: 220, y: 100 },
      { name: 'Gurdaspur Bypass', x: 380, y: 160 },
      { name: 'Puda Enclave', x: 500, y: 240 },
      { name: 'Punjabi University', x: 620, y: 320 }
    ],
    color: '#1565C0',
    softColor: '#BBDEFB'
  },
  102: {
    name: 'Route 102 (Tripuri Circle ➔ Rajindra Hospital)',
    stops: [
      { name: 'Tripuri Circle', x: 220, y: 60 },
      { name: 'Railway Station', x: 280, y: 180 },
      { name: 'Leela Bhawan', x: 340, y: 280 },
      { name: 'Rajindra Hospital', x: 440, y: 340 }
    ],
    color: '#2E7D32',
    softColor: '#C8E6C9'
  },
  103: {
    name: 'Route 103 (Urban Estate ➔ Bus Stand)',
    stops: [
      { name: 'Urban Estate', x: 600, y: 80 },
      { name: 'SST Nagar', x: 460, y: 140 },
      { name: 'Passy Road Chowk', x: 340, y: 200 },
      { name: 'Patiala Bus Stand', x: 140, y: 260 }
    ],
    color: '#C62828',
    softColor: '#FFCDD2'
  }
};

/* ==========================================================================
   MAIN DASHBOARD COMPONENT
   ========================================================================== */
export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  
  /* State for system architecture explorer */
  const [selectedNode, setSelectedNode] = useState('gps-devices');
  
  /* State for ERD database */
  const [hoveredColumnRel, setHoveredColumnRel] = useState(null);
  const [activeSqlScenario, setActiveSqlScenario] = useState('live-eta');

  /* States for Sandbox Simulator */
  const [simPlaying, setSimPlaying] = useState(true);
  const [trafficEnabled, setTrafficEnabled] = useState(false);
  const [airplaneMode, setAirplaneMode] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState('101');
  const [sosTriggered, setSosTriggered] = useState(false);
  const [co2Saved, setCo2Saved] = useState(42.8);
  const [eventLogs, setEventLogs] = useState([
    { time: '22:36:30', tag: 'system', text: 'Quantum Quirks Simulator Engine initiated.' },
    { time: '22:36:31', tag: 'system', text: 'Telemetry pipelines healthy. Replicating databases.' },
    { time: '22:36:33', tag: 'mqtt', text: 'MQTT telemetry client "PB-11-F-3388" connected.' }
  ]);

  /* State for SMS falls screen on Phone */
  const [isSmsView, setIsSmsView] = useState(false);
  const [smsInput, setSmsInput] = useState('');
  const [smsMessages, setSmsMessages] = useState([
    { sender: 'system', text: 'Welcome to Punjab Bus Offline SMS System. Send "BUS [RouteNumber]" to query real-time ETAs.' }
  ]);

  /* State for feasibility challenges accordion */
  const [activeAccordion, setActiveAccordion] = useState(null);

  /* Canvas Map Refs & Telemetry Calculation variables */
  const canvasRef = useRef(null);
  const busProgressRef = useRef(0);
  const requestRef = useRef(null);

  /* Highlight active elements based on active SQL joins */
  const currentScenarioJoins = DATABASE_SCENARIOS[activeSqlScenario].joinPath;

  /* Helper: append logs */
  const appendLog = (tag, text) => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setEventLogs(prev => [
      { time: timeStr, tag, text },
      ...prev.slice(0, 15) // Keep last 15
    ]);
  };

  /* SOS trigger handlers */
  const triggerSos = () => {
    setSosTriggered(true);
    appendLog('system', 'EMERGENCY SOS: Panic signal dispatched from commuter mobile app!');
  };

  const cancelSos = () => {
    setSosTriggered(false);
    appendLog('system', 'Emergency alarm resolved and closed by passenger.');
  };

  const resolveOperatorSos = () => {
    setSosTriggered(false);
    appendLog('system', 'Emergency event RESOLVED by operator dispatcher terminal.');
  };

  const dispatchOperatorSms = () => {
    appendLog('sms', 'BROADCAST ALERT: "Warning: Route 101 experiencing delay at Puda Chowk. Emergency services dispatched." - state operator.');
    alert('Emergency SMS Alert Broadcasted successfully to all commuters on Route 101.');
  };

  /* Offline Toggle handler */
  const handleAirplaneToggle = (e) => {
    const isChecked = e.target.checked;
    setAirplaneMode(isChecked);
    if (isChecked) {
      appendLog('system', 'WARNING: Network connection lost! Switching client applications to offline local caches.');
      setIsSmsView(true); // force SMS thread interface showing low-bandwidth gateway
    } else {
      appendLog('system', 'Network connection re-established. Syncing offline data queues and starting GPS telemetry.');
      setIsSmsView(false);
    }
  };

  /* SMS user submit */
  const handleSmsSubmit = (e) => {
    e.preventDefault();
    if (!smsInput.trim()) return;

    const userText = smsInput.trim();
    const newMsgList = [...smsMessages, { sender: 'user', text: userText }];
    setSmsMessages(newMsgList);
    setSmsInput('');
    appendLog('sms', `Incoming SMS query received from commuter: "${userText}"`);

    // Simulated parsing
    setTimeout(() => {
      let reply = '';
      const cleanText = userText.toUpperCase();
      if (cleanText.includes('BUS 101')) {
        reply = 'Gateway Reply: Bus 101 (AC-Volvo) is 6 Mins away near Puda Enclave stops. (Offline dictionary sync)';
      } else if (cleanText.includes('BUS 102')) {
        reply = 'Gateway Reply: Bus 102 (Standard) is 12 Mins away near Railway Station. (Offline dictionary sync)';
      } else if (cleanText.includes('BUS 103')) {
        reply = 'Gateway Reply: Bus 103 (Standard) is 18 Mins away near SST Nagar. (Offline dictionary sync)';
      } else {
        reply = 'Gateway Reply: Command not recognized. Type "BUS 101", "BUS 102" or "BUS 103" to query.';
      }
      setSmsMessages(prev => [...prev, { sender: 'system', text: reply }]);
      appendLog('sms', `Automated gateway reply dispatched: "${reply.slice(0, 45)}..."`);
    }, 1200);
  };

  /* Canvas draw animation loop */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight || 400;

    let progress = busProgressRef.current;

    const animate = () => {
      if (simPlaying) {
        // adjust speed based on traffic delays
        const speedDelta = trafficEnabled ? 0.001 : 0.0025;
        progress = (progress + speedDelta) % 1;
        busProgressRef.current = progress;
      }

      // Clear map
      ctx.fillStyle = '#E8F5E9'; // Mint Green backdrop
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw stylized city streets grids
      ctx.strokeStyle = '#D1EAD5';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < canvas.width; i += 60) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 60) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }

      // Draw active selected route line path
      const routeInfo = MAP_ROUTES[selectedRoute];
      if (routeInfo) {
        ctx.beginPath();
        ctx.strokeStyle = routeInfo.softColor;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        routeInfo.stops.forEach((stop, idx) => {
          if (idx === 0) ctx.moveTo(stop.x, stop.y);
          else ctx.lineTo(stop.x, stop.y);
        });
        ctx.stroke();

        // Overlay solid thin route core line
        ctx.beginPath();
        ctx.strokeStyle = routeInfo.color;
        ctx.lineWidth = 3;
        routeInfo.stops.forEach((stop, idx) => {
          if (idx === 0) ctx.moveTo(stop.x, stop.y);
          else ctx.lineTo(stop.x, stop.y);
        });
        ctx.stroke();

        // Draw orange/red dashes representing traffic blocks if toggled
        if (trafficEnabled) {
          ctx.strokeStyle = '#FF3D00';
          ctx.lineWidth = 5;
          ctx.setLineDash([8, 8]);
          ctx.beginPath();
          // Draw delay dashes near the middle stop segments
          const stopB = routeInfo.stops[Math.floor(routeInfo.stops.length / 2)];
          const stopC = routeInfo.stops[Math.floor(routeInfo.stops.length / 2) + 1] || routeInfo.stops[0];
          ctx.moveTo(stopB.x, stopB.y);
          ctx.lineTo(stopC.x, stopC.y);
          ctx.stroke();
          ctx.setLineDash([]); // clear dash
        }

        // Draw stop points
        routeInfo.stops.forEach((stop) => {
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = routeInfo.color;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(stop.x, stop.y, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Stop name labels
          ctx.fillStyle = '#2C3E50';
          ctx.font = '700 8px Plus Jakarta Sans';
          ctx.textAlign = 'center';
          ctx.fillText(stop.name, stop.x, stop.y - 12);
        });

        // Compute bus active position along coordinates
        if (routeInfo.stops.length >= 2) {
          const segmentCount = routeInfo.stops.length - 1;
          const routeProgress = progress * segmentCount;
          const currentSegmentIdx = Math.floor(routeProgress);
          const segmentPercent = routeProgress - currentSegmentIdx;

          const pA = routeInfo.stops[currentSegmentIdx];
          const pB = routeInfo.stops[currentSegmentIdx + 1] || pA;

          const busX = pA.x + (pB.x - pA.x) * segmentPercent;
          const busY = pA.y + (pB.y - pA.y) * segmentPercent;

          // Draw the active bus node circle
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#FF5252'; // Active Bus Red
          ctx.lineWidth = 3;
          ctx.shadowColor = 'rgba(0,0,0,0.15)';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(busX, busY, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0; // reset shadow

          // Labeled bus number
          ctx.fillStyle = '#FF5252';
          ctx.font = '800 8px Outfit';
          ctx.textAlign = 'center';
          ctx.fillText(`B-${selectedRoute}`, busX, busY + 3);

          // Update saved CO2 metrics softly over time
          if (simPlaying) {
            setCo2Saved(prev => +(prev + 0.001).toFixed(3));
          }
        }
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(requestRef.current);
    };
  }, [simPlaying, selectedRoute, trafficEnabled]);

  /* Copy SQL Handler */
  const handleCopySql = () => {
    const text = DATABASE_SCENARIOS[activeSqlScenario].sql;
    navigator.clipboard.writeText(text);
    alert('SQL statement copied to clipboard!');
  };

  return (
    <div className="app-container">
      
      {/* Floating Pastel Gradient Background Blobs */}
      <div className="pastel-bg-circle circle-1"></div>
      <div className="pastel-bg-circle circle-2"></div>
      <div className="pastel-bg-circle circle-3"></div>
      <div className="pastel-bg-circle circle-4"></div>

      {/* TRANS-GLASS SIDEBAR */}
      <aside className="sidebar">
        <div>
          <div className="sidebar-brand">
            <div className="brand-logo">
              <Compass className="logo-icon" />
            </div>
            <div className="brand-text">
              <h1>Quantum Quirks</h1>
              <span>SIH 2025 PS-25013</span>
            </div>
          </div>
          
          <nav className="sidebar-nav">
            <button 
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <LayoutDashboard size={20} />
              <span>System Metrics & Ops</span>
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'architecture' ? 'active' : ''}`}
              onClick={() => setActiveTab('architecture')}
            >
              <GitFork size={20} />
              <span>Infrastructure Topology</span>
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'database' ? 'active' : ''}`}
              onClick={() => setActiveTab('database')}
            >
              <DbIcon size={20} />
              <span>Database Entity Models</span>
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'feasibility' ? 'active' : ''}`}
              onClick={() => setActiveTab('feasibility')}
            >
              <ShieldCheck size={20} />
              <span>Planning & Feasibility</span>
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'simulator' ? 'active' : ''}`}
              onClick={() => setActiveTab('simulator')}
            >
              <PlayCircle size={20} />
              <span>Live Telemetry Sandbox</span>
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'impact' ? 'active' : ''}`}
              onClick={() => setActiveTab('impact')}
            >
              <Award size={20} />
              <span>Impact & Citations</span>
            </button>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="system-status">
            <div className="status-indicator-dot pulse"></div>
            <div className="status-info">
              <span className="status-title">Simulation Server</span>
              <span className="status-desc">Online & Running</span>
            </div>
          </div>
          <div className="footer-credit">
            <p>© Smart India Hackathon 2025</p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT WORKSPACE */}
      <main className="main-content">
        
        {/* APP BAR HEADER */}
        <header className="app-header">
          <div className="header-welcome">
            <h2>Punjab Tier-2 City Bus Info System</h2>
            <p>Real-Time Public Transport Tracking with Low-Bandwidth SMS Fallback</p>
          </div>
          
          <div className="header-actions">
            <div className="badge-sih">
              <span className="sih-text">Smart India Hackathon</span>
              <span className="sih-year">2025</span>
            </div>
            <div className="badge-theme">
              <Truck size={14} />
              <span>Logistics & Transport</span>
            </div>
          </div>
        </header>

        {/* SCREEN SECTION PORTALS */}
        <div className="screen-container">

          {/* ==================== SECTION 1: IDEA & CONCEPT ==================== */}
          {activeTab === 'overview' && (
            <div className="screen-section active">
              <div className="grid-layout cols-2-large gap-2">
                
                {/* Hero pitch Panel */}
                <div className="glass-card panel-hero">
                  <div className="hero-header-badge">Problem Statement ID: 25013</div>
                  <h3 className="gradient-text hero-title">Connecting Punjab’s Tier-2 Cities, Seamlessly</h3>
                  <p className="hero-paragraph">
                    Tier-2 cities face distinct infrastructure issues: sparse mobile coverage, driver training barriers, and digital exclusion. 
                    Our system delivers a <strong>low-bandwidth</strong> real-time bus tracking application, merging reliable <strong>GPS coordinates</strong> 
                    with robust <strong>offline schedules</strong> and <strong>SMS fallbacks</strong>. It keeps daily commuters in Punjab connected, even in zero-signal areas.
                  </p>
                  
                  <div className="uniqueness-box-container">
                    <h4 className="box-title">Key Project Uniqueness Indicators</h4>
                    <div className="uniqueness-grid">
                      <div className="unique-pill mint">
                        <Send size={24} />
                        <div className="pill-info">
                          <strong>SMS Fallback Engine</strong>
                          <span>Text <code>BUS [Route]</code> to query dynamic ETA completely offline</span>
                        </div>
                      </div>
                      <div className="unique-pill green">
                        <Smile size={24} />
                        <div className="pill-info">
                          <strong>Sadda Green Rewards</strong>
                          <span>Gaming eco-leaderboards to promote carbon footprint reductions</span>
                        </div>
                      </div>
                      <div className="unique-pill rose">
                        <AlertOctagon size={24} />
                        <div className="pill-info">
                          <strong>Commuter SOS Button</strong>
                          <span>Instant incident alarms routed immediately to municipal operators</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Conceptual flowchart block */}
                <div className="glass-card flex-column space-between">
                  <div>
                    <h3 className="panel-section-title"><Sliders /> Core Concept Flowchart</h3>
                    <p className="panel-section-desc">Interactive high-level components flow showing system nodes:</p>
                  </div>

                  <div className="interactive-flow-visual">
                    {/* IoT Buses */}
                    <div className="flow-element bus-element animate-float">
                      <Truck className="bus-icon text-orange" style={{ width: '32px', height: '32px' }} />
                      <div className="label">Buses with GPS App</div>
                    </div>
                    
                    {/* Arrow */}
                    <div className="flow-arrow">
                      <div className="arrow-line"></div>
                      <div className="arrow-tip"></div>
                      <span className="arrow-tag">GPS stream</span>
                    </div>

                    {/* Server */}
                    <div className="flow-element server-element">
                      <Globe className="cloud-icon text-blue" style={{ width: '32px', height: '32px' }} />
                      <div className="label">Cloud Backend & Db</div>
                    </div>

                    {/* Arrow */}
                    <div className="flow-arrow vertical-split">
                      <div className="arrow-line"></div>
                      <div className="arrow-tip"></div>
                      <span className="arrow-tag">Sync & Fallback</span>
                    </div>

                    {/* App splits */}
                    <div className="flow-elements-split">
                      <div className="flow-element app-element animate-pulse">
                        <Smartphone className="phone-icon text-green" style={{ width: '32px', height: '32px' }} />
                        <div className="label">Mobile App (ETA)</div>
                      </div>
                      <div className="flow-element sms-element">
                        <Terminal className="sms-icon text-peach" style={{ width: '32px', height: '32px' }} />
                        <div className="label">SMS Gateway</div>
                      </div>
                    </div>
                  </div>

                  <div className="tech-stack-strip">
                    <span>Robust Enterprise Tech Stack:</span>
                    <div className="tech-icons">
                      <span className="tech-tag react">React Frontend</span>
                      <span className="tech-tag node">Node.js API</span>
                      <span className="tech-tag firebase">Firebase Store</span>
                      <span className="tech-tag mongo">MongoDB Database</span>
                      <span className="tech-tag tailwind">Vanilla CSS Grid</span>
                      <span className="tech-tag socket">Socket.io Stream</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== SECTION 2: TECHNICAL ARCHITECTURE EXPLORER ==================== */}
          {activeTab === 'architecture' && (
            <div className="screen-section active">
              <div className="grid-layout cols-3-large gap-2 full-height-panel">
                
                {/* Visual Architecture block */}
                <div className="glass-card col-span-2 architectural-canvas-panel">
                  <h3 className="panel-section-title"><GitFork /> Interactive System Architecture Explorer</h3>
                  <p className="panel-section-desc">Click on any component block below to illuminate telemetry connections and review technical API documents.</p>
                  
                  <div className="diagram-wrapper">
                    {/* SVG Connections Overlay */}
                    <svg className="architecture-svg-overlay">
                      {/* Weather Feed */}
                      <line 
                        x1="120" y1="65" x2="270" y2="120" 
                        className={`flow-line ${selectedNode === 'weather-feeds' ? 'active' : ''}`} 
                      />
                      {/* Operator Schedule */}
                      <line 
                        x1="120" y1="125" x2="270" y2="135" 
                        className={`flow-line ${selectedNode === 'operator-systems' ? 'active' : ''}`} 
                      />
                      {/* IoT Telemetry */}
                      <line 
                        x1="120" y1="185" x2="270" y2="155" 
                        className={`flow-line ${selectedNode === 'gps-devices' ? 'active' : ''}`} 
                      />
                      {/* Static Db */}
                      <line 
                        x1="120" y1="245" x2="270" y2="175" 
                        className={`flow-line ${selectedNode === 'offline-db' ? 'active' : ''}`} 
                      />
                      
                      {/* Cloud Sync to calculations */}
                      <line 
                        x1="410" y1="130" x2="480" y2="110" 
                        className={`flow-line ${['cloud-store', 'eta-engine'].includes(selectedNode) ? 'active' : ''}`} 
                      />
                      {/* Cloud Sync to SOS warnings */}
                      <line 
                        x1="410" y1="165" x2="480" y2="185" 
                        className={`flow-line ${['cloud-store', 'notify-module'].includes(selectedNode) ? 'active' : ''}`} 
                      />

                      {/* Calculations to Mobile app */}
                      <line 
                        x1="570" y1="100" x2="650" y2="110" 
                        className={`flow-line ${['eta-engine', 'commuter-app'].includes(selectedNode) ? 'active' : ''}`} 
                      />
                      {/* Alerts to commuter app */}
                      <line 
                        x1="570" y1="180" x2="650" y2="130" 
                        className={`flow-line ${['notify-module', 'commuter-app'].includes(selectedNode) ? 'active' : ''}`} 
                      />
                      {/* Alerts to drivers */}
                      <line 
                        x1="570" y1="200" x2="650" y2="180" 
                        className={`flow-line ${['notify-module', 'driver-app'].includes(selectedNode) ? 'active' : ''}`} 
                      />
                      {/* Alerts to Operator Dashboard */}
                      <line 
                        x1="570" y1="210" x2="650" y2="245" 
                        className={`flow-line ${['notify-module', 'operator-dashboard'].includes(selectedNode) ? 'active' : ''}`} 
                      />
                      
                      {/* Commuter app caching link */}
                      <line 
                        x1="760" y1="110" x2="830" y2="110" 
                        className={`flow-line ${['commuter-app', 'commuter-cache'].includes(selectedNode) ? 'active' : ''}`} 
                      />
                      {/* Driver app caching link */}
                      <line 
                        x1="760" y1="180" x2="830" y2="180" 
                        className={`flow-line ${['driver-app', 'driver-cache'].includes(selectedNode) ? 'active' : ''}`} 
                      />
                    </svg>

                    <div className="architecture-grid">
                      
                      {/* Col 1: Sources */}
                      <div className="arch-column">
                        <div className="column-header">Data Sources</div>
                        
                        <div 
                          className={`arch-node pastel-cream ${selectedNode === 'weather-feeds' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('weather-feeds')}
                        >
                          <CloudRain className="text-orange" />
                          <div className="node-label">Traffic & Weather Feeds</div>
                        </div>
                        
                        <div 
                          className={`arch-node pastel-cream ${selectedNode === 'operator-systems' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('operator-systems')}
                        >
                          <Server className="text-orange" />
                          <div className="node-label">Operator Systems</div>
                        </div>
                        
                        <div 
                          className={`arch-node pastel-cream ${selectedNode === 'gps-devices' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('gps-devices')}
                        >
                          <Activity className="text-orange" />
                          <div className="node-label">Real-Time GPS Devices</div>
                        </div>
                        
                        <div 
                          className={`arch-node pastel-cream ${selectedNode === 'offline-db' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('offline-db')}
                        >
                          <HardDrive className="text-orange" />
                          <div className="node-label">Offline Route Database</div>
                        </div>
                      </div>

                      {/* Col 2: Core Platform */}
                      <div className="arch-column">
                        <div className="column-header">Core Platform</div>
                        
                        <div 
                          className={`arch-node arch-node-large pastel-lavender ${selectedNode === 'cloud-store' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('cloud-store')}
                        >
                          <DbIcon className="text-lavender" size={32} />
                          <div className="node-label">Cloud Storage & Sync Engine</div>
                          <span className="sub-node">Event Store & Security</span>
                        </div>

                        <div className="arch-nodes-row">
                          <div 
                            className={`arch-node pastel-lavender ${selectedNode === 'eta-engine' ? 'active-trace' : ''}`}
                            onClick={() => setSelectedNode('eta-engine')}
                          >
                            <Activity className="text-lavender" />
                            <div className="node-label">ETA Engine</div>
                          </div>
                          
                          <div 
                            className={`arch-node pastel-lavender ${selectedNode === 'notify-module' ? 'active-trace' : ''}`}
                            onClick={() => setSelectedNode('notify-module')}
                          >
                            <Bell className="text-lavender" />
                            <div className="node-label">SOS Notification</div>
                          </div>
                        </div>
                      </div>

                      {/* Col 3: User interfaces */}
                      <div className="arch-column">
                        <div className="column-header">User Roles</div>
                        
                        <div 
                          className={`arch-node pastel-sky ${selectedNode === 'commuter-app' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('commuter-app')}
                        >
                          <Smartphone className="text-blue" />
                          <div className="node-label">Commuter App</div>
                        </div>
                        
                        <div 
                          className={`arch-node pastel-sky ${selectedNode === 'driver-app' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('driver-app')}
                        >
                          <Truck className="text-blue" />
                          <div className="node-label">Driver App</div>
                        </div>
                        
                        <div 
                          className={`arch-node pastel-sky ${selectedNode === 'operator-dashboard' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('operator-dashboard')}
                        >
                          <Monitor className="text-blue" />
                          <div className="node-label">Operator Terminal</div>
                        </div>
                      </div>

                      {/* Col 4: Resilience layer */}
                      <div className="arch-column">
                        <div className="column-header">Resilience Layer</div>
                        
                        <div 
                          className={`arch-node pastel-green ${selectedNode === 'network-layer' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('network-layer')}
                        >
                          <Wifi className="text-green" />
                          <div className="node-label">IoT Network Bridge</div>
                        </div>
                        
                        <div 
                          className={`arch-node pastel-green ${selectedNode === 'commuter-cache' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('commuter-cache')}
                        >
                          <DownloadCloud className="text-green" />
                          <div className="node-label">Commuter Cache</div>
                        </div>

                        <div 
                          className={`arch-node pastel-green ${selectedNode === 'driver-cache' ? 'active-trace' : ''}`}
                          onClick={() => setSelectedNode('driver-cache')}
                        >
                          <HardDrive className="text-green" />
                          <div className="node-label">Driver Cache</div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Architecture inspector side Panel */}
                <div className="glass-card architectural-details-panel">
                  {!selectedNode ? (
                    <div className="inspector-empty-state">
                      <Info className="pulse" />
                      <h4>Component Inspector</h4>
                      <p>Click on any architecture node in the diagram to inspect technical details, API endpoints, and real-time database models.</p>
                    </div>
                  ) : (
                    <div className="inspector-content">
                      <div className="inspector-header">
                        <div className="node-type-badge">{ARCHITECTURE_NODES[selectedNode].type}</div>
                        <h3 id="insp-title">{ARCHITECTURE_NODES[selectedNode].title}</h3>
                      </div>
                      
                      <div className="inspector-scroller">
                        <div className="inspector-section">
                          <h5 className="section-micro-heading">Technical Purpose</h5>
                          <p id="insp-desc">{ARCHITECTURE_NODES[selectedNode].desc}</p>
                        </div>

                        <div className="inspector-section">
                          <h5 className="section-micro-heading">API Reference Signature</h5>
                          <div className="api-card">
                            <span className={`api-method ${ARCHITECTURE_NODES[selectedNode].api.startsWith('POST') ? 'POST' : 'GET'}`}>
                              {ARCHITECTURE_NODES[selectedNode].api.split(' ')[0]}
                            </span>
                            <code className="api-endpoint">{ARCHITECTURE_NODES[selectedNode].api.split(' ')[1]}</code>
                          </div>
                          <p className="api-desc">{ARCHITECTURE_NODES[selectedNode].apiDesc}</p>
                        </div>

                        <div className="inspector-section">
                          <h5 className="section-micro-heading">Operational Resilience Specs</h5>
                          <ul className="specs-list">
                            {ARCHITECTURE_NODES[selectedNode].specs.map((spec, idx) => (
                              <li key={idx}>{spec}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="inspector-section">
                          <h5 className="section-micro-heading">Active JSON Schema</h5>
                          <pre className="json-code">
                            <code>{JSON.stringify(ARCHITECTURE_NODES[selectedNode].schema, null, 2)}</code>
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ==================== SECTION 3: DATABASE SCHEMA ERD ==================== */}
          {activeTab === 'database' && (
            <div className="screen-section active">
              <div className="grid-layout cols-3-large gap-2 full-height-panel">
                
                {/* Visual ERD schema cards */}
                <div className="glass-card col-span-2 relative-layout overflow-hidden flex-column">
                  <h3 className="panel-section-title"><DbIcon /> Relational Database Schema ERD (12 Tables)</h3>
                  <p className="panel-section-desc">Interactive Database ER Schema mapping. Hover over key fields to trace active associations. Highlighted cards reflect active tables in the right Console SQL Scenario.</p>
                  
                  <div className="erd-canvas">
                    <div className="erd-tables-grid">
                      
                      {/* Table: BUSES */}
                      <div className={`erd-table-card table-orange ${currentScenarioJoins.includes('BUSES') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">BUSES</span>
                          <Truck size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div 
                            className={`erd-row pk ${hoveredColumnRel === 'vehicleid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('vehicleid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">PK</span> VehicleID <span className="type">VARCHAR(15)</span>
                          </div>
                          <div className="erd-row">LicensePlate <span className="type">VARCHAR(12) [U]</span></div>
                          <div className="erd-row">Type <span className="type">ENUM('AC', 'Non-AC')</span></div>
                          <div className="erd-row">Capacity <span className="type">INT</span></div>
                          <div className="erd-row">FuelType <span className="type">VARCHAR(10)</span></div>
                          <div className="erd-row">Status <span className="type">VARCHAR(15)</span></div>
                          
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'depotid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('depotid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> AssignedDepotID <span className="type">INT</span>
                          </div>
                          
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'routeid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('routeid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> CurrentRouteID <span className="type">INT</span>
                          </div>
                        </div>
                      </div>

                      {/* Table: ROUTES */}
                      <div className={`erd-table-card table-yellow ${currentScenarioJoins.includes('ROUTES') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">ROUTES</span>
                          <Compass size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div 
                            className={`erd-row pk ${hoveredColumnRel === 'routeid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('routeid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">PK</span> RouteID <span className="type">INT</span>
                          </div>
                          <div className="erd-row">RouteName <span className="type">VARCHAR(100)</span></div>
                          <div className="erd-row">StartLocation <span className="type">VARCHAR(100)</span></div>
                          <div className="erd-row">EndLocation <span className="type">VARCHAR(100)</span></div>
                          <div className="erd-row">Distance <span className="type">DECIMAL(5,2)</span></div>
                          <div className="erd-row">EstimatedDuration <span className="type">INT</span></div>
                        </div>
                      </div>

                      {/* Table: BUS_STOPS */}
                      <div className={`erd-table-card table-green ${currentScenarioJoins.includes('BUS_STOPS') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">BUS_STOPS</span>
                          <MapPin size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div 
                            className={`erd-row pk ${hoveredColumnRel === 'stopid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('stopid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">PK</span> StopID <span className="type">INT</span>
                          </div>
                          <div className="erd-row">StopName <span className="type">VARCHAR(100)</span></div>
                          <div className="erd-row">Latitude <span className="type">DECIMAL(9,6)</span></div>
                          <div className="erd-row">Longitude <span className="type">DECIMAL(9,6)</span></div>
                          <div className="erd-row">Address <span className="type">TEXT</span></div>
                          <div className="erd-row">IsActive <span className="type">BOOLEAN</span></div>
                        </div>
                      </div>

                      {/* Table: SCHEDULES */}
                      <div className={`erd-table-card table-blue ${currentScenarioJoins.includes('SCHEDULES') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">SCHEDULES</span>
                          <Calendar size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div 
                            className={`erd-row pk ${hoveredColumnRel === 'scheduleid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('scheduleid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">PK</span> ScheduleID <span className="type">INT</span>
                          </div>
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'routeid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('routeid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> RouteID <span className="type">INT</span>
                          </div>
                          <div className="erd-row">DepartureTime <span className="type">TIME</span></div>
                          <div className="erd-row">ArrivalTime <span className="type">TIME</span></div>
                          <div className="erd-row">Frequency <span className="type">INT</span></div>
                          <div className="erd-row">DaysOfWeek <span className="type">VARCHAR(20)</span></div>
                        </div>
                      </div>

                      {/* Table: TRIPS */}
                      <div className={`erd-table-card table-purple ${currentScenarioJoins.includes('TRIPS') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">TRIPS</span>
                          <Milestone size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div 
                            className={`erd-row pk ${hoveredColumnRel === 'tripid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('tripid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">PK</span> TripID <span className="type">INT</span>
                          </div>
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'vehicleid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('vehicleid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> BusID <span className="type">VARCHAR(15)</span>
                          </div>
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'routeid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('routeid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> RouteID <span className="type">INT</span>
                          </div>
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'driverid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('driverid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> DriverID <span className="type">INT</span>
                          </div>
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'scheduleid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('scheduleid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> ScheduleID <span className="type">INT</span>
                          </div>
                          <div className="erd-row">ActualStartTime <span className="type">DATETIME</span></div>
                        </div>
                      </div>

                      {/* Table: GPS_LOCATIONS */}
                      <div className={`erd-table-card table-orange ${currentScenarioJoins.includes('GPS_LOCATIONS') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">GPS_LOCATIONS</span>
                          <Activity size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div className="erd-row pk"><span class="key-icon">PK</span> GPSID <span className="type">INT</span></div>
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'vehicleid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('vehicleid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> BusID <span className="type">VARCHAR(15)</span>
                          </div>
                          <div className="erd-row">Latitude <span className="type">DECIMAL(9,6)</span></div>
                          <div className="erd-row">Longitude <span className="type">DECIMAL(9,6)</span></div>
                          <div className="erd-row">Speed <span className="type">DECIMAL(4,1)</span></div>
                          <div className="erd-row">Heading <span className="type">DECIMAL(4,1)</span></div>
                          <div className="erd-row">Timestamp <span className="type">DATETIME</span></div>
                          <div className="erd-row">AccuracyLevel <span className="type">INT</span></div>
                        </div>
                      </div>

                      {/* Table: ETA_CALCULATIONS */}
                      <div className={`erd-table-card table-green ${currentScenarioJoins.includes('ETA_CALCULATIONS') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">ETA_CALCULATIONS</span>
                          <Activity size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div className="erd-row pk"><span class="key-icon">PK</span> ETAID <span className="type">INT</span></div>
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'vehicleid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('vehicleid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> BusID <span className="type">VARCHAR(15)</span>
                          </div>
                          <div 
                            className={`erd-row fk ${hoveredColumnRel === 'stopid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('stopid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">FK</span> StopID <span className="type">INT</span>
                          </div>
                          <div className="erd-row">CalculatedETA <span className="type">INT</span></div>
                          <div className="erd-row">ConfidenceLevel <span className="type">DECIMAL(3,2)</span></div>
                          <div className="erd-row">CalculationMethod <span className="type">VARCHAR(20)</span></div>
                          <div className="erd-row">Timestamp <span className="type">DATETIME</span></div>
                        </div>
                      </div>

                      {/* Table: USERS */}
                      <div className={`erd-table-card table-rose ${currentScenarioJoins.includes('USERS') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">USERS</span>
                          <Users size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div 
                            className={`erd-row pk ${hoveredColumnRel === 'userid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('userid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">PK</span> UserID <span className="type">INT</span>
                          </div>
                          <div className="erd-row">Username <span className="type">VARCHAR(50)</span></div>
                          <div className="erd-row">Email <span className="type">VARCHAR(100)</span></div>
                          <div className="erd-row">Phone <span className="type">VARCHAR(15) [U]</span></div>
                          <div className="erd-row">PasswordHash <span className="type">CHAR(60)</span></div>
                          <div className="erd-row">UserType <span className="type">VARCHAR(15)</span></div>
                        </div>
                      </div>

                      {/* Table: DRIVERS */}
                      <div className={`erd-table-card table-purple ${currentScenarioJoins.includes('DRIVERS') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">DRIVERS</span>
                          <User size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div 
                            className={`erd-row pk ${hoveredColumnRel === 'driverid' ? 'highlighted' : ''}`}
                            onMouseEnter={() => setHoveredColumnRel('driverid')}
                            onMouseLeave={() => setHoveredColumnRel(null)}
                          >
                            <span className="key-icon">PK</span> DriverID <span className="type">INT</span>
                          </div>
                          <div className="erd-row">Name <span className="type">VARCHAR(100)</span></div>
                          <div className="erd-row">LicenseNumber <span className="type">VARCHAR(20)</span></div>
                          <div className="erd-row">ContactInfo <span className="type">VARCHAR(15)</span></div>
                          <div className="erd-row">HireDate <span className="type">DATE</span></div>
                          <div className="erd-row">Shift <span className="type">VARCHAR(15)</span></div>
                        </div>
                      </div>

                      {/* Table: SMS_QUERIES */}
                      <div className={`erd-table-card table-rose ${currentScenarioJoins.includes('SMS_QUERIES') ? 'highlighted' : 'dimmed'}`}>
                        <div className="erd-table-header">
                          <span className="title">SMS_QUERIES</span>
                          <Terminal size={14} />
                        </div>
                        <div className="erd-table-rows">
                          <div className="erd-row pk"><span class="key-icon">PK</span> QueryID <span className="type">INT</span></div>
                          <div className="erd-row">PhoneNumber <span className="type">VARCHAR(15)</span></div>
                          <div className="erd-row">QueryText <span className="type">VARCHAR(160)</span></div>
                          <div className="erd-row">Timestamp <span className="type">DATETIME</span></div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

                {/* SQL Scenario Console panel */}
                <div className="glass-card architectural-details-panel">
                  <h3 className="panel-section-title"><Terminal /> ERD Query Console</h3>
                  <p className="panel-section-desc">Select a database scenario below to view pre-constructed relational SQL statement blocks and join metrics.</p>
                  
                  <div className="sql-console-scroller">
                    <div className="console-actions">
                      {Object.keys(DATABASE_SCENARIOS).map((key) => (
                        <button
                          key={key}
                          className={`sql-scenario-btn ${activeSqlScenario === key ? 'active' : ''}`}
                          onClick={() => setActiveSqlScenario(key)}
                        >
                          {key === 'live-eta' && <Activity size={14} />}
                          {key === 'carbon-leaderboard' && <Smile size={14} />}
                          {key === 'driver-schedules' && <User size={14} />}
                          {key === 'offline-sms' && <Terminal size={14} />}
                          <span>{DATABASE_SCENARIOS[key].title}</span>
                        </button>
                      ))}
                    </div>

                    <div className="console-sql-box">
                      <div className="sql-header">
                        <span>Active SQL Statement (MySQL)</span>
                        <button className="copy-sql-btn" onClick={handleCopySql}>
                          <Copy size={12} />
                          <span>Copy</span>
                        </button>
                      </div>
                      <pre className="sql-code-block">
                        <code>{DATABASE_SCENARIOS[activeSqlScenario].sql}</code>
                      </pre>
                    </div>

                    <div className="console-flow-explainer">
                      <h5 className="section-micro-heading">Query Execution Path</h5>
                      <p>{DATABASE_SCENARIOS[activeSqlScenario].explanation}</p>
                      
                      <div className="flow-pill-container" style={{ marginTop: '0.5rem' }}>
                        {DATABASE_SCENARIOS[activeSqlScenario].joinPath.map((table, idx) => (
                          <React.Fragment key={table}>
                            {idx > 0 && <span className="join-arrow">➔</span>}
                            <span 
                              className={`join-pill ${
                                table === 'BUSES' || table === 'GPS_LOCATIONS' ? 'orange' :
                                table === 'ROUTES' || table === 'SCHEDULES' ? 'blue' : 'green'
                              }`}
                            >
                              {table}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== SECTION 4: SANDBOX SIMULATOR ==================== */}
          {activeTab === 'simulator' && (
            <div className="screen-section active">
              <div className="grid-layout cols-3-large gap-2 full-height-panel">
                
                {/* Telemetry Canvas Map */}
                <div className="glass-card col-span-2 relative-layout flex-column p-0 overflow-hidden">
                  
                  <div className="sim-map-header">
                    <div className="sim-header-info">
                      <h3><Globe /> Live Telemetry Map Canvas</h3>
                      <span className="status-pill text-green">
                        <i className="pulse-green"></i> 
                        {simPlaying ? 'Simulation Active: Patiala Transit Circuit' : 'Simulation Paused'}
                      </span>
                    </div>
                    
                    <div className="sim-header-actions">
                      <button 
                        className={`sim-control-btn ${simPlaying ? 'active' : ''}`}
                        onClick={() => setSimPlaying(!simPlaying)}
                      >
                        {simPlaying ? <Pause size={14} /> : <Play size={14} />}
                        <span>{simPlaying ? 'Pause Sim' : 'Start Sim'}</span>
                      </button>
                      
                      <button 
                        className="sim-control-btn"
                        onClick={() => {
                          busProgressRef.current = 0;
                          appendLog('system', 'Restarting vehicle tracking indexes.');
                        }}
                      >
                        <RefreshCw size={14} />
                        <span>Reset</span>
                      </button>
                      
                      <button 
                        className={`sim-control-btn ${trafficEnabled ? 'active' : ''}`}
                        onClick={() => {
                          setTrafficEnabled(!trafficEnabled);
                          appendLog('system', !trafficEnabled ? 'Heavy traffic jam simulated on bypass. Speed coefficients reduced.' : 'Traffic cleared. High speed routing restored.');
                        }}
                      >
                        <TrafficCone size={14} />
                        <span>Simulate Traffic</span>
                      </button>
                    </div>
                  </div>

                  <div className="simulation-map-container" style={{ height: '360px' }}>
                    <canvas ref={canvasRef} id="sim-map-canvas"></canvas>
                    
                    {/* Floating Eco widgets */}
                    <div className="floating-map-widget eco-widget">
                      <Smile size={14} />
                      <span>CO₂ Saved: <strong>{co2Saved.toFixed(2)} kg</strong></span>
                    </div>

                    <div className="floating-map-widget route-widget">
                      <Milestone size={14} />
                      <span>Active: <strong>{MAP_ROUTES[selectedRoute].name}</strong></span>
                    </div>
                  </div>

                  {/* Telemetry ingestion events terminal */}
                  <div className="sim-logger">
                    <div className="logger-title">
                      <Terminal size={12} />
                      <span>Live IoT System Ingestion Stream</span>
                    </div>
                    <div className="logger-lines">
                      {eventLogs.map((log, idx) => (
                        <div className="log-line" key={idx}>
                          <span className="log-time">[{log.time}]</span>{' '}
                          <span className={`log-tag ${log.tag}`}>{log.tag.toUpperCase()}</span>{' '}
                          <span>{log.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Commuter Smartphone Mockup Sandbox */}
                <div className="flex-column gap-2">
                  <div className="smartphone-shell">
                    <div className="smartphone-notch"></div>
                    
                    {/* Commuter Phone UI App Screen */}
                    {!isSmsView ? (
                      <div className="phone-screen" id="commuter-phone-screen">
                        
                        <div className="phone-status-bar">
                          <span className="phone-time">22:36</span>
                          <div className="phone-network-symbols">
                            <Signal size={10} />
                            <span className="network-mode">4G</span>
                            <Battery size={10} />
                          </div>
                        </div>

                        <div className="phone-nav">
                          <div className="phone-brand">
                            <MapPin size={14} style={{ display: 'inline', marginRight: '2px', color: '#1565C0' }} />
                            <span>Quantum Tracking</span>
                          </div>
                          <button className="phone-sos-btn" onClick={triggerSos}>SOS</button>
                        </div>

                        <div className="phone-app-scroller">
                          
                          {airplaneMode && (
                            <div className="phone-network-alert">
                              <WifiOff size={12} />
                              <span>Offline mode loaded schedules.</span>
                            </div>
                          )}

                          <div className="phone-card">
                            <label className="phone-label">Find Your Bus Route</label>
                            <select 
                              className="phone-select"
                              value={selectedRoute}
                              onChange={(e) => {
                                setSelectedRoute(e.target.value);
                                appendLog('system', `Commuter changed route tracking preference to: Route ${e.target.value}`);
                              }}
                            >
                              <option value="101">Route 101 (Patiala Terminal ➔ Punjabi Uni)</option>
                              <option value="102">Route 102 (Tripuri Circle ➔ Rajindra Hosp)</option>
                              <option value="103">Route 103 (Urban Estate ➔ Bus Stand)</option>
                            </select>
                          </div>

                          <div className="phone-section-title">Active Buses on Route</div>
                          
                          <div className="phone-buses-list">
                            <div className="phone-bus-item">
                              <div className="bus-header">
                                <span className="bus-number">Bus {selectedRoute} (AC Volvo)</span>
                                <span className="bus-eta text-green">
                                  ETA: {trafficEnabled ? '16 Mins' : '6 Mins'}
                                </span>
                              </div>
                              <div className="bus-details">
                                <span>Next: Puda Enclave</span>
                                <span>Seats: 12 Open</span>
                              </div>
                            </div>
                            
                            <div className="phone-bus-item">
                              <div className="bus-header">
                                <span className="bus-number">Bus {selectedRoute}B (Standard)</span>
                                <span className="bus-eta text-orange">
                                  ETA: {trafficEnabled ? '26 Mins' : '18 Mins'}
                                </span>
                              </div>
                              <div className="bus-details">
                                <span>Next: Bypass chowk</span>
                                <span>Seats: 29 Open</span>
                              </div>
                            </div>
                          </div>

                          {/* Sadda Green dashboard rankings */}
                          <div className="phone-card eco-card">
                            <div className="eco-header">
                              <Smile size={14} style={{ color: '#2E7D32' }} />
                              <span>Sadda Green Leaderboard</span>
                            </div>
                            <div className="eco-rankings">
                              <div className="eco-rank-item active-user">
                                <span className="rank">#1</span>
                                <span className="name">You (Quantum Commuter)</span>
                                <span className="score text-green">140 pts</span>
                              </div>
                              <div className="eco-rank-item">
                                <span className="rank">#2</span>
                                <span className="name">Gurpreet Singh</span>
                                <span className="score">125 pts</span>
                              </div>
                              <div className="eco-rank-item">
                                <span className="rank">#3</span>
                                <span className="name">Harpreet Kaur</span>
                                <span className="score">112 pts</span>
                              </div>
                            </div>
                          </div>

                          {/* SOS phone overlay */}
                          {sosTriggered && (
                            <div className="sos-alarm-screen">
                              <AlertOctagon className="pulse-red" size={54} />
                              <h3>SOS Alarm Active!</h3>
                              <p>Connecting with Operator Control Hub dispatches...</p>
                              <button className="cancel-sos-btn" onClick={cancelSos}>Cancel Alert</button>
                            </div>
                          )}

                        </div>

                      </div>
                    ) : (
                      /* Phone Offline SMS fallback screen */
                      <div className="phone-screen" id="commuter-sms-screen">
                        
                        <div className="phone-status-bar">
                          <span className="phone-time">22:36</span>
                          <div className="phone-network-symbols">
                            <Signal size={10} />
                            <span className="network-mode">SMS</span>
                            <Battery size={10} />
                          </div>
                        </div>

                        <div className="sms-nav">
                          {!airplaneMode && (
                            <button className="sms-back-btn" onClick={() => setIsSmsView(false)}>
                              <ChevronLeft size={14} />
                              <span>App</span>
                            </button>
                          )}
                          <span>SMS Gateway: 1900-555</span>
                        </div>

                        <div className="sms-thread">
                          {smsMessages.map((msg, idx) => (
                            <div className={`sms-bubble ${msg.sender === 'user' ? 'sent' : 'received'}`} key={idx}>
                              {msg.text}
                            </div>
                          ))}
                        </div>

                        <form className="sms-input-row" onSubmit={handleSmsSubmit}>
                          <input 
                            type="text" 
                            className="sms-input"
                            value={smsInput}
                            onChange={(e) => setSmsInput(e.target.value)}
                            placeholder={airplaneMode ? 'Type BUS 101...' : 'Send "BUS 101" to query...'}
                          />
                          <button type="submit" className="sms-send-btn">
                            <Send size={12} />
                          </button>
                        </form>

                      </div>
                    )}
                  </div>

                  {/* Sandbox control panel desk */}
                  <div className="glass-card flex-column space-between p-2 flex-grow-1">
                    <h4 className="panel-section-title"><Sliders /> Sandbox Control Desk</h4>
                    
                    <div className="control-grid-vertical">
                      {/* Zero signal Toggle switch */}
                      <div className="control-row">
                        <div className="control-label">
                          <strong>Low-Bandwidth Fallback</strong>
                          <span>Toggles Airplane mode (SMS Gateway ONLY)</span>
                        </div>
                        <label className="toggle-switch">
                          <input 
                            type="checkbox"
                            checked={airplaneMode}
                            onChange={handleAirplaneToggle}
                          />
                          <span className="slider-round"></span>
                        </label>
                      </div>

                      {/* Operator console alarms desk */}
                      <div className={`operator-alert-card ${sosTriggered ? 'sos-active' : ''}`}>
                        <div className="alert-status-header">
                          <ShieldAlert className={sosTriggered ? 'pulse-red text-red' : 'text-blue'} size={18} />
                          <span>
                            {sosTriggered 
                              ? 'EMERGENCY SOS: COMMUTER ALARM TRIGGERED!' 
                              : 'Operator Console: All Systems Nominal'}
                          </span>
                        </div>
                        
                        {sosTriggered && (
                          <div className="alert-action-area">
                            <button className="action-btn resolve" onClick={resolveOperatorSos}>
                              Resolve SOS Alert
                            </button>
                            <button className="action-btn dispatch" onClick={dispatchOperatorSms}>
                              Broadcast SMS Delay
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* ==================== SECTION 5: FEASIBILITY & VIABILITY ==================== */}
          {activeTab === 'feasibility' && (
            <div className="screen-section active">
              <div className="grid-layout cols-2-large gap-2">
                
                {/* Feasibility quadrants flip cards */}
                <div className="flex-column gap-2">
                  <h3 className="panel-section-title"><ShieldCheck /> The Four Feasibility Pillars</h3>
                  <p className="panel-section-desc">Our project passes comprehensive technical, operational, user, and economic audits. Click a card to read verification details.</p>
                  
                  <div className="feasibility-card-grid">
                    
                    {/* Card 1: Technical Feasibility */}
                    <div className="feasibility-flip-card">
                      <div className="card-inner">
                        <div className="card-front pastel-sky">
                          <div className="front-header">
                            <Activity />
                            <span>Pillar 01</span>
                          </div>
                          <h4>Technical Feasibility</h4>
                          <p>Highly achievable stack with React frontend, Node.js controllers, and Firebase/SQL persistence layer.</p>
                          <div className="click-to-flip">Hover to inspect <ArrowRight size={12} /></div>
                        </div>
                        <div className="card-back pastel-sky">
                          <h4>Verification Details</h4>
                          <p>Uses standardized telemetry pipelines and Socket.io web-socket endpoints. Seamlessly integrates with low-cost hardware like vehicle trackers, scaling easily on cloud node containers.</p>
                          <div className="click-to-flip"><ArrowLeft size={12} /> Flip back</div>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: Operational Feasibility */}
                    <div className="feasibility-flip-card">
                      <div className="card-inner">
                        <div className="card-front pastel-cream">
                          <div className="front-header">
                            <Sliders />
                            <span>Pillar 02</span>
                          </div>
                          <h4>Operational Feasibility</h4>
                          <p>Blends with digitized depots, offline local schedules, and direct GSM telemetry trackers.</p>
                          <div className="click-to-flip">Hover to inspect <ArrowRight size={12} /></div>
                        </div>
                        <div className="card-back pastel-cream">
                          <h4>Verification Details</h4>
                          <p>Accommodates low-connectivity routes common in Tier-2/3 sectors through custom offline database sync. Local caches store schedule maps, removing network dependencies for simple ETA lookup.</p>
                          <div className="click-to-flip"><ArrowLeft size={12} /> Flip back</div>
                        </div>
                      </div>
                    </div>

                    {/* Card 3: Economic Feasibility */}
                    <div className="feasibility-flip-card">
                      <div className="card-inner">
                        <div className="card-front pastel-green">
                          <div className="front-header">
                            <CreditCard />
                            <span>Pillar 03</span>
                          </div>
                          <h4>Economic Feasibility</h4>
                          <p>Low deployment cost leveraging open-source components and existing Android hardware packages.</p>
                          <div className="click-to-flip">Hover to inspect <ArrowRight size={12} /></div>
                        </div>
                        <div className="card-back pastel-green">
                          <h4>Verification Details</h4>
                          <p>Enables clear monetization streams: digital ticketing integration commissions, targeted local advertising banners, and premium vendor APIs for commercial route tracking data.</p>
                          <div className="click-to-flip"><ArrowLeft size={12} /> Flip back</div>
                        </div>
                      </div>
                    </div>

                    {/* Card 4: User Feasibility */}
                    <div className="feasibility-flip-card">
                      <div className="card-inner">
                        <div className="card-front pastel-rose">
                          <div className="front-header">
                            <Users />
                            <span>Pillar 04</span>
                          </div>
                          <h4>User Feasibility</h4>
                          <p>Clean, distraction-free commuter dashboards and optimized console workflows for bus operators.</p>
                          <div className="click-to-flip">Hover to inspect <ArrowRight size={12} /></div>
                        </div>
                        <div className="card-back pastel-rose">
                          <h4>Verification Details</h4>
                          <p>Addresses commuter barriers with local language support (Punjabi/Hindi), large contrast fonts, simple one-touch SOS options, and the lightweight offline SMS communication framework.</p>
                          <div className="click-to-flip"><ArrowLeft size={12} /> Flip back</div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Viability Summary Grid & Accordions */}
                <div className="flex-column gap-2">
                  <h3 className="panel-section-title"><Award /> Project Viability & Challenges</h3>
                  <p className="panel-section-desc">Analysis of project risks, risk-mitigation measures, and viability metrics.</p>

                  <div className="glass-card viability-summary-grid">
                    <div className="viability-metric-block">
                      <span className="m-title">Technical Viability</span>
                      <div className="m-value-wrapper">
                        <span className="m-val text-blue">96%</span>
                        <span className="m-label">Resilience Score</span>
                      </div>
                      <p>Lightweight controllers with automated offline caching dispatches high availability.</p>
                    </div>
                    
                    <div className="viability-metric-block">
                      <span className="m-title">Economic Viability</span>
                      <div className="m-value-wrapper">
                        <span className="m-val text-green">14 Mo</span>
                        <span className="m-label">Estimated ROI</span>
                      </div>
                      <p>Open source frameworks ensure minimal deployment and maintenance costs.</p>
                    </div>

                    <div className="viability-metric-block">
                      <span className="m-title">Operational Viability</span>
                      <div className="m-value-wrapper">
                        <span className="m-val text-orange">Plug & Play</span>
                        <span className="m-label">Adoption Workflow</span>
                      </div>
                      <p>Extremely simple driver terminals encourage instant fleet adoption.</p>
                    </div>
                  </div>

                  {/* Challenges Accordion */}
                  <div className="glass-card flex-column p-0 overflow-hidden">
                    <div className="accordion-header-title">Potential Core Challenges & Solved Countermeasures</div>
                    
                    <div className="challenges-accordion-wrapper">
                      
                      <div className={`accordion-item ${activeAccordion === 0 ? 'active' : ''}`}>
                        <button className="accordion-trigger" onClick={() => setActiveAccordion(activeAccordion === 0 ? null : 0)}>
                          <span>GPS Accuracy & Signal Drift</span>
                          <ChevronDown />
                        </button>
                        <div className="accordion-content">
                          <p>
                            High-density city routes cause multi-path signal reflections. 
                            We address this using **Kalman Filtering** on telemetry inputs, smoothing coordinate anomalies, 
                            and integrating network cell-tower localization when GPS signals drop completely.
                          </p>
                        </div>
                      </div>

                      <div className={`accordion-item ${activeAccordion === 1 ? 'active' : ''}`}>
                        <button className="accordion-trigger" onClick={() => setActiveAccordion(activeAccordion === 1 ? null : 1)}>
                          <span>Operator & Driver Onboarding</span>
                          <ChevronDown />
                        </button>
                        <div className="accordion-content">
                          <p>
                            Drivers are often resistant to complex mobile interfaces. 
                            Our driver terminal application features an automatic **"Tap & Go"** route lock, 
                            voice-broadcast route shifts, and an extremely simple status switcher console to encourage adoption.
                          </p>
                        </div>
                      </div>

                      <div className={`accordion-item ${activeAccordion === 2 ? 'active' : ''}`}>
                        <button className="accordion-trigger" onClick={() => setActiveAccordion(activeAccordion === 2 ? null : 2)}>
                          <span>Complete Cellular Blackouts</span>
                          <ChevronDown />
                        </button>
                        <div className="accordion-content">
                          <p>
                            Rural Punjab routes often feature no-data coverage zones. 
                            Our **Dual-Engine Sync Pipeline** immediately stores telemetry in the Driver Cache locally 
                            and activates our SMS GSM gateway to relay essential ETAs through compressed SMS protocols.
                          </p>
                        </div>
                      </div>

                      <div className={`accordion-item ${activeAccordion === 3 ? 'active' : ''}`}>
                        <button className="accordion-trigger" onClick={() => setActiveAccordion(activeAccordion === 3 ? null : 3)}>
                          <span>Peak Data Ingestion Spikes</span>
                          <ChevronDown />
                        </button>
                        <div className="accordion-content">
                          <p>
                            Thousands of simultaneous commuters can overload databases. 
                            We utilize a **Redis In-Memory caching layer** and MQTT messaging broker architecture 
                            to stream updates efficiently, keeping main storage databases optimized.
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* ==================== SECTION 6: IMPACT & REFERENCES ==================== */}
          {activeTab === 'impact' && (
            <div className="screen-section active">
              <div className="grid-layout cols-3-large gap-2">
                
                {/* Benefits grids */}
                <div className="glass-card col-span-2 flex-column space-between">
                  <div>
                    <h3 className="panel-section-title"><Smile /> System Impact & Benefits Grid</h3>
                    <p className="panel-section-desc">Key metrics and advantages our tracking dashboard provides for different stakeholders (Slide 5):</p>
                  </div>

                  <div className="benefits-split-cards">
                    
                    {/* Passenger Benefits */}
                    <div className="benefit-box pastel-sky">
                      <div className="b-header">
                        <Smile />
                        <span>Passenger Advantages</span>
                      </div>
                      <ul className="benefit-list">
                        <li><CheckCircle className="text-blue" /> <span><strong>Quick Transit Lookup:</strong> Easy ETA access for daily commuters.</span></li>
                        <li><CheckCircle className="text-blue" /> <span><strong>Reliable SMS Fallback:</strong> Real-time information, even offline.</span></li>
                        <li><CheckCircle className="text-blue" /> <span><strong>Route Bookmarks:</strong> Save and pin favorite daily route search profiles.</span></li>
                        <li><CheckCircle className="text-blue" /> <span><strong>SOS Safety Alarm:</strong> Peace of mind with active dispatcher links.</span></li>
                      </ul>
                    </div>

                    {/* Departmental Benefits */}
                    <div className="benefit-box pastel-cream">
                      <div className="b-header">
                        <Building />
                        <span>Departmental Advantages</span>
                      </div>
                      <ul className="benefit-list">
                        <li><CheckCircle className="text-orange" /> <span><strong>Workload Reductions:</strong> Automates scheduling and delays.</span></li>
                        <li><CheckCircle className="text-orange" /> <span><strong>Enhanced Customer Satisfaction:</strong> Better predictability.</span></li>
                        <li><CheckCircle className="text-orange" /> <span><strong>Data-Driven Operations:</strong> Visual dashboards and trends.</span></li>
                        <li><CheckCircle className="text-orange" /> <span><strong>Lower Emissions:</strong> Better route matching saves fuel.</span></li>
                      </ul>
                    </div>

                  </div>

                  {/* Future scopes */}
                  <div className="future-scopes-panel">
                    <h4 className="panel-section-title"><Expand /> Planned Future Extensions</h4>
                    <div className="scopes-grid">
                      <div className="scope-item">
                        <Expand />
                        <strong>Statewide Scaling</strong>
                        <span>Extending routes to cover Tier-3 zones across North India.</span>
                      </div>
                      <div className="scope-item">
                        <CreditCard />
                        <strong>Unified UPI Ticketing</strong>
                        <span>In-app digital bus tickets via QR codes.</span>
                      </div>
                      <div className="scope-item">
                        <Brain />
                        <strong>AI Scheduling Engine</strong>
                        <span>Automated bus scheduling based on passenger traffic patterns.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Case Study Research Hub */}
                <div className="glass-card flex-column space-between">
                  <div>
                    <h3 className="panel-section-title"><Library /> Research & Case Studies Hub</h3>
                    <p className="panel-section-desc">Documented case studies and research models that validate our architectural approach (Slide 6):</p>
                  </div>

                  <div className="citations-scroller">
                    
                    {/* RSRTC */}
                    <div className="citation-card">
                      <div className="cit-header">
                        <span className="cit-source">RSRTC (Rajasthan)</span>
                        <span className="cit-tag">Mobile & SMS</span>
                      </div>
                      <p className="cit-body">
                        Successfully integrated digital ticketing with live tracking. Their use of automated SMS alerts for booking confirmations and schedule queries directly mirrors our low-bandwidth design.
                      </p>
                    </div>

                    {/* HRTC */}
                    <div className="citation-card">
                      <div className="cit-header">
                        <span class="cit-source">HRTC (Himachal Pradesh)</span>
                        <span class="cit-tag">Hilly Coverage</span>
                      </div>
                      <p className="cit-body">
                        Deployed satellite-assisted GPS in extreme terrain. Provided crucial validation for robust cache synchronization during extended cellular connection dropouts in valleys.
                      </p>
                    </div>

                    {/* BMTC */}
                    <div className="citation-card">
                      <div className="cit-header">
                        <span className="cit-source">BMTC (Bengaluru)</span>
                        <span className="cit-tag">Scalable Backend</span>
                      </div>
                      <p className="cit-body">
                        Pioneered the Namma BMTC app, showcasing high-concurrency GPS stream processing. Guided our database choice and implementation of Redis and MQTT brokers.
                      </p>
                    </div>

                  </div>

                  <div className="references-footer-list">
                    <h5 className="section-micro-heading">Reference Citations</h5>
                    <ul className="ref-links">
                      <li>
                        <LinkIcon size={14} /> 
                        <a href="https://www.rsrtconline.rajasthan.gov.in" target="_blank" rel="noreferrer" className="ref-link-anchor">
                          RSRTC Digital Ticketing & Mobile services
                        </a>
                      </li>
                      <li>
                        <FileText size={14} /> 
                        <span>Times of India article on HRTC intelligent system launch.</span>
                      </li>
                      <li>
                        <Globe size={14} /> 
                        <span>BMTC Wikipedia Overview & Intelligent Transport framework.</span>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </main>

    </div>
  );
}
