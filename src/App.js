import React, { useState, useEffect, useCallback } from "react";

// ==========================================
// 🔌 API CONFIGURATION
// ==========================================
const API_URL = "http://localhost:3001/api";
const API_KEY = "geckones-secret-key-change-me";
const API_HEADERS = { "Content-Type": "application/json", "x-api-key": API_KEY };

// ==========================================
// 🌍 TRANSLATION DICTIONARY (i18n)
// ==========================================
const translations = {
  en: {
    home: "Home", ecosystem: "Ecosystem", controls: "Controls", measurements: "Measurements", schedules: "Schedules", alerts: "Alerts",
    greeting: "Hey there", weight: "Weight", hatchDate: "Hatch Date", species: "Species", name: "Name",
    warmSide: "Warm Side", coolSide: "Cool Side", gradient: "Gradient", humidity: "Humidity", optimal: "Optimal", check: "Check", status: "Status",
    soilMoisture: "Soil Moisture", waterLevel: "Water Level", waterPH: "Water pH", target: "Target", minMax: "Min: 20% | Max: 100%",
    quickActions: "Quick Actions", dayMode: "Day Mode", nightMode: "Night Mode", quickMist: "Quick Mist",
    deviceControl: "Device Control", active: "Active", envTargets: "Environmental Targets",
    dataAnalytics: "Data Analytics", stabilityScore: "Environmental Stability", stabilitySub: "Last 7 Days",
    tempVar: "Temp Variance", humAdherence: "Humidity Adherence", lightCycle: "Light Cycle Accuracy",
    atmospheric: "Atmospheric", subAndWater: "Substrate & Water", temp: "Temperature",
    sunCycle: "Sun Cycle", sunriseSim: "Sunrise Sim", sunsetSim: "Sunset Sim", deviceTimers: "Device Timers",
    turnOn: "Turn ON", turnOff: "Turn OFF", sysThresholds: "System Thresholds",
    settingsProfile: "Settings & Profile", myAccount: "My Account", hardwareBlueprint: "Hardware Blueprint", appPrefs: "App Preferences", secureLogOut: "Secure Log Out",
    sysArch: "System Architecture", hardwareHealth: "Hardware Health", sysOnline: "All Systems Online", uptime: "Uptime",
    feedingLog: "Feeding Log", logMeal: "+ Log New Meal", noMeals: "No meals logged.", whatEaten: "What did they eat?", save: "Save",
    maintenance: "Maintenance Checklist", addTask: "Add a task...", cleanGlass: "Clean glass doors", refillMister: "Refill mister reservoir", checkIsopods: "Check isopods/springtails",
    editProfile: "Edit Profile", saveProfile: "Save Profile", back: "Back", backHome: "Back to Home",
    getStarted: "Welcome to Themestos", enterApp: "Enter Dashboard", email: "Email", pass: "Password", displayName: "Display Name",
    enclosureName: "Enclosure Name", hubDesig: "Hub Designation", changePass: "Change Password", saveConfigs: "Save Configurations",
    daysOfWeek: ['S','M','T','W','T','F','S'],
    // Ecosystem additions
    floraCatalog: "Flora Catalog", addPlant: "Add Plant", plantName: "Common Name", botanicalName: "Botanical Name", plantedOn: "Planted On",
    microfauna: "Microfauna (Cleanup Crew)", substrate: "Substrate Composition", comingSoon: "Module coming soon..."
  },
  es: {
    home: "Inicio", ecosystem: "Ecosistema", controls: "Controles", measurements: "Medidas", schedules: "Horarios", alerts: "Alertas",
    greeting: "Hola", weight: "Peso", hatchDate: "Eclosión", species: "Especie", name: "Nombre",
    warmSide: "Lado Cálido", coolSide: "Lado Frío", gradient: "Gradiente", humidity: "Humedad", optimal: "Óptimo", check: "Revisar", status: "Estado",
    soilMoisture: "Humedad Suelo", waterLevel: "Nivel de Agua", waterPH: "pH del Agua", target: "Objetivo", minMax: "Mín: 20% | Máx: 100%",
    quickActions: "Acciones Rápidas", dayMode: "Modo Día", nightMode: "Modo Noche", quickMist: "Rocío Rápido",
    deviceControl: "Control Dispositivos", active: "Activos", envTargets: "Objetivos Ambientales",
    dataAnalytics: "Análisis de Datos", stabilityScore: "Estabilidad Ambiental", stabilitySub: "Últimos 7 Días",
    tempVar: "Variación Temp.", humAdherence: "Precisión Humedad", lightCycle: "Precisión Luz",
    atmospheric: "Atmosférico", subAndWater: "Sustrato y Agua", temp: "Temperatura",
    sunCycle: "Ciclo Solar", sunriseSim: "Amanecer", sunsetSim: "Atardecer", deviceTimers: "Temporizadores",
    turnOn: "Encender", turnOff: "Apagar", sysThresholds: "Límites del Sistema",
    settingsProfile: "Ajustes y Perfil", myAccount: "Mi Cuenta", hardwareBlueprint: "Esquema de Hardware", appPrefs: "Preferencias de App", secureLogOut: "Cerrar Sesión",
    sysArch: "Arquitectura del Sistema", hardwareHealth: "Salud del Hardware", sysOnline: "Sistemas en Línea", uptime: "Tiempo Activo",
    feedingLog: "Registro de Alimentación", logMeal: "+ Registrar Comida", noMeals: "No hay comidas registradas.", whatEaten: "¿Qué comió?", save: "Guardar",
    maintenance: "Lista de Mantenimiento", addTask: "Añadir tarea...", cleanGlass: "Limpiar cristales", refillMister: "Rellenar agua", checkIsopods: "Revisar isópodos",
    editProfile: "Editar Perfil", saveProfile: "Guardar Perfil", back: "Volver", backHome: "Volver a Inicio",
    getStarted: "Bienvenido a Themestos", enterApp: "Entrar al Panel", email: "Correo", pass: "Contraseña", displayName: "Tu Nombre",
    enclosureName: "Nombre del Terrario", hubDesig: "Nombre del Hub", changePass: "Cambiar Contraseña", saveConfigs: "Guardar Configuración",
    daysOfWeek: ['D','L','M','M','J','V','S'],
    // Ecosystem additions
    floraCatalog: "Catálogo de Flora", addPlant: "Añadir Planta", plantName: "Nombre Común", botanicalName: "Nombre Botánico", plantedOn: "Plantado el",
    microfauna: "Microfauna (Limpieza)", substrate: "Composición del Sustrato", comingSoon: "Módulo próximamente..."
  }
};

// ==========================================
// 🎨 THEME & GLASSMORPHISM ENGINE
// ==========================================
const THEMES = [
  {
    id: "charcoal", name: "Charcoal", bg: "bg-[#161716]", textMain: "text-[#ECE8E0]", textSub: "text-[#A1A896]",
    glass: "bg-white/5 border border-white/10 backdrop-blur-xl shadow-lg", glassActive: "bg-white/15 border-white/30 backdrop-blur-xl shadow-xl", inputBg: "bg-white/5", accent: "#ECE8E0", chartAccent: "#A1A896"
  },
  {
    id: "forest", name: "Forest", bg: "bg-[#3C4A33]", textMain: "text-[#ECE8E0]", textSub: "text-[#A1A896]",
    glass: "bg-black/20 border border-white/10 backdrop-blur-xl shadow-xl", glassActive: "bg-black/40 border-white/30 backdrop-blur-xl shadow-2xl", inputBg: "bg-black/20", accent: "#ECE8E0", chartAccent: "#A1A896"
  },
  {
    id: "birch", name: "Birch", bg: "bg-[#ECE8E0]", textMain: "text-[#161716]", textSub: "text-[#3C4A33]",
    glass: "bg-white/40 border border-white/60 backdrop-blur-xl shadow-sm", glassActive: "bg-white/70 border-white/80 backdrop-blur-xl shadow-md", inputBg: "bg-white/50", accent: "#3C4A33", chartAccent: "#657059"
  }
];

// ==========================================
// 🖋️ SVG ICON LIBRARY
// ==========================================
function Icon({ name, className = "w-6 h-6" }) {
  const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className };
  switch (name) {
    case "sun": return <svg {...svgProps}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-7.07 1.41 1.41m12.72 12.72 1.41 1.41M2 12h2m16 0h2m-11.34 5.66-1.41 1.41m12.72-12.72-1.41 1.41"/></svg>;
    case "moon": return <svg {...svgProps}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>;
    case "cloudSun": return <svg {...svgProps}><path d="M12 2v2m-7.07 2.93 1.41 1.41M20 12h2m-2.93-7.07-1.41 1.41M15.947 12.65a4 4 0 0 0-5.925-4.128M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/></svg>;
    case "flame": return <svg {...svgProps}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>;
    case "droplet": return <svg {...svgProps}><path d="M12 22a5 5 0 0 0 5-5c0-2-2.5-7-5-12-2.5 5-5 10-5 12a5 5 0 0 0 5 5z"/></svg>;
    case "leaf": return <svg {...svgProps}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>;
    case "wind": return <svg {...svgProps}><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>;
    case "lightbulb": return <svg {...svgProps}><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/></svg>;
    case "thermometer": return <svg {...svgProps}><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>;
    case "alert": return <svg {...svgProps}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3ZM12 9v4M12 17h.01"/></svg>;
    case "info": return <svg {...svgProps}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>;
    case "user": return <svg {...svgProps}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
    case "chevronRight": return <svg {...svgProps}><path d="m9 18 6-6-6-6"/></svg>;
    case "chevronLeft": return <svg {...svgProps}><path d="m15 18-6-6 6-6"/></svg>;
    case "chip": return <svg {...svgProps}><rect width="16" height="16" x="4" y="4" rx="2"/><path d="M9 8h6M9 12h6M9 16h6M4 8H2M4 12H2M4 16H2M22 8h-2M22 12h-2M22 16h-2"/></svg>;
    case "flask": return <svg {...svgProps}><path d="M9 2v4l-4 10v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4L15 6V2M9 2h6M5 16h14"/></svg>;
    case "waves": return <svg {...svgProps}><path d="M2 12h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M22 12h.01"/><path d="M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>;
    case "palette": return <svg {...svgProps}><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>;
    case "sunrise": return <svg {...svgProps}><path d="M12 2v6m0 14v-4M4.93 10.93l4.24 4.24M19.07 10.93l-4.24 4.24M2 18h20"/><path d="M12 10a4 4 0 0 0-4 4h8a4 4 0 0 0-4-4Z"/></svg>;
    case "sunset": return <svg {...svgProps}><path d="M12 10a4 4 0 0 0-4 4h8a4 4 0 0 0-4-4ZM2 18h20M12 2v6M4.93 10.93l4.24 4.24M19.07 10.93l-4.24 4.24M12 22v-4"/></svg>;
    case "heart": return <svg {...svgProps}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>;
    case "clipboard": return <svg {...svgProps}><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>;
    case "edit": return <svg {...svgProps}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
    case "plus": return <svg {...svgProps}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
    case "calendar": return <svg {...svgProps}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
    case "server": return <svg {...svgProps}><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>;
    case "bug": return <svg {...svgProps}><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M17.47 9c1.93-.2 3.53-1.9 3.53-4"/><path d="M8 14H4"/><path d="M16 14h4"/><path d="M9.5 18c-2.3 1.2-4.5 1-4.5 1"/><path d="M14.5 18c2.3 1.2 4.5 1 4.5 1"/></svg>;
    case "layers": return <svg {...svgProps}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>;
    default: return null;
  }
}

// ==========================================
// 🧩 GLASSMORPHISM UI COMPONENTS
// ==========================================
function GlassCard({ children, theme, className = "", onClick }) {
  return (
    <div onClick={onClick} className={`${theme.glass} rounded-[32px] p-6 transition-all duration-500 ${className} ${onClick ? 'cursor-pointer hover:bg-white/10' : ''}`}>
      {children}
    </div>
  );
}

function ClimateOverview({ tempWarm, tempCool, humidity, uvIndex, user, theme, t }) {
  const gradient = (tempWarm - tempCool).toFixed(1);
  return (
    <GlassCard theme={theme} className="mb-6 relative overflow-hidden">
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-white opacity-20 rounded-full blur-2xl"></div>
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center gap-4">
          <div className={`${theme.textMain} opacity-80`}><Icon name="cloudSun" className="w-10 h-10" /></div>
          <div>
            <h2 className={`${theme.textMain} font-bold text-xl tracking-tight`}>{user.enclosureName}</h2>
            <p className={`${theme.textSub} font-medium text-xs uppercase tracking-widest mt-0.5`}>{user.hubName}</p>
          </div>
        </div>
        <div className="text-right flex flex-col items-end">
          <span className={`text-5xl font-light ${theme.textMain} tracking-tighter leading-none`}>{tempWarm}°</span>
          <span className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-1`}>{t('warmSide')}</span>
        </div>
      </div>

      <div className={`flex justify-between mt-4 pt-5 border-t border-current opacity-80 relative z-10`}>
        <div className="text-center">
          <p className={`${theme.textMain} font-semibold text-lg`}>{tempCool}°</p>
          <p className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-1`}>{t('coolSide')}</p>
        </div>
        <div className="text-center">
          <p className={`${theme.textMain} font-semibold text-lg`}>{gradient}°</p>
          <p className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-1`}>{t('gradient')}</p>
        </div>
        <div className="text-center">
          <p className={`${theme.textMain} font-semibold text-lg`}>{humidity}%</p>
          <p className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-1`}>{t('humidity')}</p>
        </div>
      </div>
    </GlassCard>
  );
}

function MiniGlassWidget({ label, value, subValue, iconName, theme }) {
  return (
    <div className={`${theme.glass} rounded-[24px] p-5 flex flex-col justify-between transition-all duration-500`}>
      <div className="flex items-center justify-between mb-3">
        <span className={`${theme.textMain} opacity-70`}><Icon name={iconName} className="w-5 h-5" /></span>
        <span className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest`}>{label}</span>
      </div>
      <div>
        <span className={`${theme.textMain} text-2xl font-light tracking-tight`}>{value}</span>
        <p className={`${theme.textSub} text-[10px] font-medium mt-1`}>{subValue}</p>
      </div>
    </div>
  );
}

function DeviceCard({ label, on, mode, onToggle, onModeToggle, iconName, disabled, theme }) {
  const cardStyle = on ? theme.glassActive : theme.glass;
  const toggleBg = on ? `bg-[${theme.accent}]` : "bg-black/20";
  const textOpacity = on ? "opacity-100" : "opacity-60";

  return (
    <div className={`${cardStyle} rounded-[28px] p-5 flex flex-col justify-between h-44 transition-all duration-500 relative overflow-hidden ${disabled ? "opacity-50" : ""}`}>
      <div className="flex justify-between items-start">
        <div className={`${theme.textMain} ${textOpacity} transition-opacity duration-500`}><Icon name={iconName} className="w-7 h-7" /></div>
        <button onClick={onToggle} disabled={disabled} className={`relative w-10 h-5 rounded-full transition-colors duration-500 ${toggleBg} border border-white/20`}>
          <span className={`absolute top-[1.5px] w-4 h-4 bg-white rounded-full transition-all duration-500 shadow-sm ${on ? "left-5" : "left-1"}`} />
        </button>
      </div>
      <div>
        <h3 className={`${theme.textMain} font-semibold text-lg leading-tight tracking-tight mb-2`}>{label}</h3>
        <button onClick={onModeToggle} className={`text-[9px] px-2.5 py-1 rounded-lg border border-current opacity-80 uppercase font-bold tracking-widest transition-colors hover:bg-white/10 ${theme.textSub}`}>
          {mode}
        </button>
      </div>
    </div>
  );
}

function SliderWidget({ label, value, min, max, unit, onChange, iconName, theme }) {
  return (
    <div className={`${theme.glass} rounded-[24px] p-5 flex flex-col gap-3 col-span-2 transition-all duration-500`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`${theme.textMain} opacity-70`}><Icon name={iconName} className="w-5 h-5" /></div>
          <span className={`${theme.textMain} font-semibold text-sm tracking-tight`}>{label}</span>
        </div>
        <span className={`font-light text-lg ${theme.textMain}`}>{value}<span className="text-sm">{unit}</span></span>
      </div>
      <input type="range" min={min} max={max} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className={`w-full h-1.5 rounded-full appearance-none cursor-pointer bg-black/20 transition-all duration-500`}
        style={{ accentColor: theme.accent }} />
    </div>
  );
}

function BarChartWidget({ title, data, theme, iconName, unit }) {
  const maxVal = data.length > 0 ? Math.max(...data.map(d => d.value)) : 100;
  const yTicks = [maxVal, maxVal * 0.66, maxVal * 0.33, 0].map(v => Math.round(v));

  return (
    <GlassCard theme={theme} className="mb-5">
      <div className="flex items-center gap-3 mb-6">
        <Icon name={iconName} className={`w-5 h-5 ${theme.textMain} opacity-80`} />
        <h3 className={`${theme.textMain} font-semibold text-lg tracking-tight`}>{title}</h3>
      </div>
      <div className="flex h-40 gap-3">
        <div className="flex flex-col justify-between text-[9px] text-current opacity-60 font-bold h-full pb-5">
          {yTicks.map((t, i) => <span key={i}>{t}{unit}</span>)}
        </div>
        <div className="flex items-end justify-between flex-1 gap-2 h-full">
          {data.map((d, i) => {
            const heightPct = Math.max((d.value / maxVal) * 100, 10);
            return (
              <div key={i} className="flex flex-col items-center flex-1 gap-2 h-full justify-end">
                <div className="w-full bg-black/10 rounded-t-md relative flex items-end justify-center" style={{ height: '100%' }}>
                  <div className={`w-full rounded-t-md transition-all duration-1000 ease-out hover:opacity-80`} 
                       style={{ height: `${heightPct}%`, backgroundColor: theme.chartAccent }}></div>
                </div>
                <span className={`${theme.textSub} text-[9px] font-bold uppercase`}>{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </GlassCard>
  );
}

function ScheduleWidget({ label, on, off, onChangeOn, onChangeOff, iconName, theme, t }) {
  return (
    <div className={`${theme.glass} rounded-[28px] p-6 flex flex-col gap-5 transition-all duration-500`}>
      <div className={`flex items-center gap-3 border-b border-current opacity-80 pb-4`}>
        <div className={`${theme.textMain}`}><Icon name={iconName} className="w-5 h-5" /></div>
        <span className={`${theme.textMain} font-semibold text-sm tracking-tight`}>{label}</span>
      </div>
      <div className="flex gap-4">
        <div className={`flex-1 ${theme.inputBg} rounded-2xl p-4 transition-all duration-500`}>
          <label className={`${theme.textSub} font-bold text-[10px] mb-2 block uppercase tracking-widest`}>{t('turnOn')}</label>
          <input type="time" value={on} onChange={e => onChangeOn(e.target.value)}
            className={`w-full bg-transparent ${theme.textMain} text-lg font-light outline-none`}
            style={{ colorScheme: theme.id === "birch" ? "light" : "dark" }} />
        </div>
        <div className={`flex-1 ${theme.inputBg} rounded-2xl p-4 transition-all duration-500`}>
          <label className={`${theme.textSub} font-bold text-[10px] mb-2 block uppercase tracking-widest`}>{t('turnOff')}</label>
          <input type="time" value={off} onChange={e => onChangeOff(e.target.value)}
            className={`w-full bg-transparent ${theme.textMain} text-lg font-light outline-none`}
            style={{ colorScheme: theme.id === "birch" ? "light" : "dark" }} />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 🔐 AUTHENTICATION SCREEN
// ==========================================
function AuthScreen({ onAuth, themeIndex, setThemeIndex, lang, setLang }) {
  // Hardcoded to true so the user must always sign up/init with their name
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [passInput, setPassInput] = useState("");
  
  const theme = THEMES[themeIndex];
  const t = (key) => translations[lang][key] || key;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAuth(nameInput, emailInput); 
  };

  return (
    <div className={`min-h-screen flex flex-col justify-center px-6 ${theme.bg} transition-colors duration-700`} style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="absolute top-12 right-6 flex gap-3">
        <button onClick={() => setLang(lang === 'en' ? 'es' : 'en')} className={`p-3 rounded-full ${theme.glass} transition-all duration-500 font-bold text-xs ${theme.textMain}`}>
          {lang.toUpperCase()}
        </button>
        <button onClick={() => setThemeIndex((themeIndex + 1) % THEMES.length)} className={`p-3 rounded-full ${theme.glass} transition-all duration-500`}>
          <Icon name="palette" className={`w-5 h-5 ${theme.textMain}`} />
        </button>
      </div>
      
      <div className="text-center mb-10">
        <h1 className={`font-light tracking-tighter text-5xl ${theme.textMain} mb-3`}>Themestos</h1>
        <p className={`${theme.textSub} font-medium tracking-wide`}>Bioactive Control Interface</p>
      </div>
      
      <div className={`${theme.glass} rounded-[40px] p-8`}>
        <h2 className={`${theme.textMain} font-semibold text-2xl mb-8 tracking-tight`}>{t('getStarted')}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-2`}>{t('displayName')}</label>
            <input type="text" required value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="Alex" className={`w-full ${theme.inputBg} ${theme.textMain} rounded-2xl p-4 outline-none focus:ring-1 focus:ring-white/50 transition-all border border-transparent`} />
          </div>
          <div>
            <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-2`}>{t('email')}</label>
            <input type="email" required value={emailInput} onChange={e => setEmailInput(e.target.value)} placeholder="gecko@example.com" className={`w-full ${theme.inputBg} ${theme.textMain} rounded-2xl p-4 outline-none focus:ring-1 focus:ring-white/50 transition-all border border-transparent`} />
          </div>
          <div>
            <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-2`}>{t('pass')}</label>
            <input type="password" required value={passInput} onChange={e => setPassInput(e.target.value)} placeholder="••••••••" className={`w-full ${theme.inputBg} ${theme.textMain} rounded-2xl p-4 outline-none focus:ring-1 focus:ring-white/50 transition-all border border-transparent`} />
          </div>
          <button type="submit" className={`w-full font-bold py-4 rounded-2xl mt-4 transition-transform active:scale-95 shadow-lg`} style={{ backgroundColor: theme.accent, color: theme.bg }}>
            {t('enterApp')}
          </button>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// 🦎 MAIN DASHBOARD
// ==========================================
// Added "Ecosystem" to main tabs
const TABS = ["Home", "Ecosystem", "Controls", "Measurements", "Schedules", "Alerts"];

function Dashboard({ themeIndex, setThemeIndex, lang, setLang, onLogout, user, setUser }) {
  const [tab, setTab] = useState("Home");
  const [isStale, setIsStale] = useState(false);
  const theme = THEMES[themeIndex];
  const t = (key) => translations[lang][key] || key;

  // --- Animal Profile State (Gaspar) ---
  const [animal, setAnimal] = useState({ name: "Gaspar", species: t('species'), weight: "42g", hatchDate: "2022-08-15" });
  const [isEditingAnimal, setIsEditingAnimal] = useState(false);

  // --- Calendar & Feeding Log State ---
  const todayStr = new Date().toISOString().split('T')[0];
  const [feedings, setFeedings] = useState([{ date: todayStr, food: "Pangea Fig & Insect" }, { date: "2023-10-25", food: "Crickets (Dusted)" }]);
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [newMealMode, setNewMealMode] = useState(false);
  const [newMealText, setNewMealText] = useState("");

  // --- Maintenance Checklist State ---
  const [checklist, setChecklist] = useState([
    { id: 1, text: "cleanGlass", done: false, isCustom: false },
    { id: 2, text: "refillMister", done: false, isCustom: false },
    { id: 3, text: "checkIsopods", done: true, isCustom: false }
  ]);
  const [newTaskText, setNewTaskText] = useState("");

  // --- Flora/Plant State ---
  const [plants, setPlants] = useState([
    { id: 1, name: "Golden Pothos", species: "Epipremnum aureum", date: "2023-09-01" },
    { id: 2, name: "Bromeliad", species: "Neoregelia", date: "2023-09-15" }
  ]);
  const [isAddingPlant, setIsAddingPlant] = useState(false);
  const [newPlant, setNewPlant] = useState({ name: "", species: "", date: todayStr });

  // --- Sensor State ---
  const [tempWarm, setTempWarm] = useState(26.5);
  const [tempCool, setTempCool] = useState(22.0);
  const [humidity, setHumidity] = useState(72);
  const [uvIndex, setUvIndex] = useState(0.4);
  const [waterLevel, setWaterLevel] = useState(84);
  const [pH, setPh] = useState(6.8);
  const [soilMoisture, setSoilMoisture] = useState(65);

  // --- Controls & Modes State ---
  const [controls, setControls] = useState({ uvOn: true, misterOn: false, heatOn: true, ledOn: true });
  const [modes, setModes] = useState({ mister: 'Auto', heat: 'Auto', uv: 'Scheduled', led: 'Scheduled' });
  
  const [targetTemp, setTargetTemp] = useState(24.0);
  const [targetHumidity, setTargetHumidity] = useState(75);
  const [targetSoilMoisture, setTargetSoilMoisture] = useState(60);
  const [uvIntensity, setUvIntensity] = useState(60);
  const [ledBrightness, setLedBrightness] = useState(75);

  // Schedules
  const [sunriseTime, setSunriseTime] = useState("06:30");
  const [sunsetTime, setSunsetTime] = useState("19:00");
  const [uvOnTime, setUvOnTime] = useState("07:00");
  const [uvOffTime, setUvOffTime] = useState("19:00");
  const [misterOnTime, setMisterOnTime] = useState("08:00");
  const [misterOffTime, setMisterOffTime] = useState("08:05");
  const [heatOnTime, setHeatOnTime] = useState("06:30");
  const [heatOffTime, setHeatOffTime] = useState("20:00");

  const [chartTimeRange, setChartTimeRange] = useState("Week");
  
  const mockChartData = {
    Day: {
      temp: [{label: '4AM', value: 21}, {label: '8AM', value: 22}, {label: '12PM', value: 25}, {label: '4PM', value: 26}, {label: '8PM', value: 24}, {label: '12AM', value: 22}],
      hum: [{label: '4AM', value: 85}, {label: '8AM', value: 80}, {label: '12PM', value: 65}, {label: '4PM', value: 60}, {label: '8PM', value: 75}, {label: '12AM', value: 80}],
      soil: [{label: '4AM', value: 65}, {label: '8AM', value: 64}, {label: '12PM', value: 60}, {label: '4PM', value: 58}, {label: '8PM', value: 62}, {label: '12AM', value: 65}],
    },
    Week: {
      temp: [{label: 'Mon', value: 23}, {label: 'Tue', value: 24}, {label: 'Wed', value: 23.5}, {label: 'Thu', value: 25}, {label: 'Fri', value: 24.5}, {label: 'Sat', value: 23}, {label: 'Sun', value: 22}],
      hum: [{label: 'Mon', value: 70}, {label: 'Tue', value: 75}, {label: 'Wed', value: 72}, {label: 'Thu', value: 68}, {label: 'Fri', value: 80}, {label: 'Sat', value: 85}, {label: 'Sun', value: 72}],
      soil: [{label: 'Mon', value: 60}, {label: 'Tue', value: 65}, {label: 'Wed', value: 62}, {label: 'Thu', value: 58}, {label: 'Fri', value: 70}, {label: 'Sat', value: 65}, {label: 'Sun', value: 60}],
    },
    Month: {
      temp: [{label: 'W1', value: 23}, {label: 'W2', value: 24}, {label: 'W3', value: 22}, {label: 'W4', value: 25}],
      hum: [{label: 'W1', value: 75}, {label: 'W2', value: 70}, {label: 'W3', value: 80}, {label: 'W4', value: 72}],
      soil: [{label: 'W1', value: 62}, {label: 'W2', value: 58}, {label: 'W3', value: 65}, {label: 'W4', value: 60}],
    }
  };

  const tempHistory = mockChartData[chartTimeRange].temp;
  const humHistory = mockChartData[chartTimeRange].hum;
  const soilHistory = mockChartData[chartTimeRange].soil;

  const alerts = [
    { id: 1, type: "warning", msg: "Humidity dropped below 50% at 14:32", time: "2h ago" },
  ];

  const activeDeviceCount = [controls.misterOn, controls.heatOn, controls.uvOn, controls.ledOn].filter(Boolean).length;

  const fetchState = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/state`, { headers: API_HEADERS });
      if (!res.ok) return;
      const data = await res.json();
      setHumidity(data.sensors.humidity);
      setUvIndex(data.sensors.uvIndex);
      setControls(data.controls);
      setIsStale(data.sensorHealth?.isStale || false);
    } catch (err) {}
  }, []);

  useEffect(() => {
    fetchState();
    const id = setInterval(fetchState, 2000);
    return () => clearInterval(id);
  }, [fetchState]);

  const toggleDevice = useCallback(async (deviceName, deviceKey) => {
    const currentState = controls[deviceName];
    const newState = !currentState;
    setControls(prev => ({ ...prev, [deviceName]: newState }));
    setModes(prev => ({ ...prev, [deviceKey]: 'Manual' }));

    try {
      await fetch(`${API_URL}/control`, {
        method: "POST", headers: API_HEADERS,
        body: JSON.stringify({ device: deviceName, state: newState }),
      });
    } catch (err) {}
  }, [controls]);

  const cycleMode = useCallback((deviceKey) => {
    const cycle = { 'Manual': 'Scheduled', 'Scheduled': 'Auto', 'Auto': 'Manual' };
    setModes(prev => ({ ...prev, [deviceKey]: cycle[prev[deviceKey]] }));
  }, []);

  const applyPreset = useCallback((preset) => {
    if (preset === 'day') setControls(prev => ({ ...prev, uvOn: true, heatOn: true, ledOn: true }));
    if (preset === 'night') setControls(prev => ({ ...prev, uvOn: false, heatOn: false, ledOn: false }));
  }, []);

  const quickMist = useCallback(() => {
    setControls(prev => ({ ...prev, misterOn: true }));
    setModes(prev => ({ ...prev, mister: 'Manual' }));
    setTimeout(() => setControls(prev => ({ ...prev, misterOn: false })), 5000);
  }, []);

  // --- Care Tab Helpers ---
  const toggleTask = (id) => {
    setChecklist(checklist.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      setChecklist([...checklist, { id: Date.now(), text: newTaskText, done: false, isCustom: true }]);
      setNewTaskText("");
    }
  };

  const addMeal = (e) => {
    e.preventDefault();
    if (newMealText.trim()) {
      setFeedings([{ date: selectedDate, food: newMealText }, ...feedings]);
      setNewMealText("");
      setNewMealMode(false);
    }
  };

  const handleAddPlant = (e) => {
    e.preventDefault();
    if(newPlant.name) {
       setPlants([...plants, { id: Date.now(), ...newPlant }]);
       setNewPlant({name: "", species: "", date: todayStr});
       setIsAddingPlant(false);
    }
  };

  const currentYear = parseInt(selectedDate.split('-')[0]);
  const currentMonth = parseInt(selectedDate.split('-')[1]) - 1;
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const calendarDays = Array(firstDayOfMonth).fill(null).concat(Array.from({length: daysInMonth}, (_, i) => i + 1));

  // Deep Menu Navigation Logic 
  const isSubMenu = ["Profile", "EditAccount", "Hardware", "Animal"].includes(tab);
  let backTarget = "Home";
  if (tab === "EditAccount" || tab === "Hardware") backTarget = "Profile";
  else if (tab === "Profile" || tab === "Animal") backTarget = "Home";

  return (
    <div className={`min-h-screen ${theme.bg} transition-colors duration-700 pb-12`} style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* HEADER */}
      <div className="px-6 pt-14 pb-4 flex items-center justify-between">
        {!isSubMenu ? (
          <div>
            <h1 className={`font-light text-3xl tracking-tight ${theme.textMain}`}>{t('greeting')}, <span className="font-bold">{user.name}</span></h1>
          </div>
        ) : (
          <button onClick={() => setTab(backTarget)} className={`flex items-center gap-2 font-bold text-sm ${theme.textSub} transition-colors hover:${theme.textMain}`}>
            <Icon name="chevronLeft" className="w-5 h-5" /> {backTarget === 'Profile' ? t('settingsProfile') : t('backHome')}
          </button>
        )}
        
        <div className="flex items-center gap-3">
          <button onClick={() => setLang(lang === 'en' ? 'es' : 'en')} className={`p-3 rounded-full ${theme.glass} transition-all duration-500 font-bold text-xs ${theme.textMain}`}>
            {lang.toUpperCase()}
          </button>
          <button onClick={() => setThemeIndex((themeIndex + 1) % THEMES.length)} className={`p-3 rounded-full ${theme.glass} transition-all duration-500 shadow-sm`}>
            <Icon name="palette" className={`w-5 h-5 ${theme.textMain}`} />
          </button>
          <button onClick={() => setTab("Profile")} className={`p-3 rounded-full ${isSubMenu && tab !== 'Animal' ? theme.glassActive : theme.glass} transition-all duration-500 shadow-sm`}>
            <Icon name="user" className={`w-5 h-5 ${theme.textMain}`} />
          </button>
        </div>
      </div>

      {isStale && !isSubMenu && (
        <div className="mx-6 mb-6 bg-red-900/40 border border-red-500/50 rounded-2xl p-4 text-center backdrop-blur-md">
          <span className="text-red-200 font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2">
            <Icon name="alert" className="w-4 h-4" /> System Offline — Fail-Safe Active
          </span>
        </div>
      )}

      {/* PILL TABS */}
      {!isSubMenu && (
        <div className="px-6 pb-2 mb-6 flex gap-3 overflow-x-auto hide-scrollbar">
          {TABS.map(tKey => {
            const localizedTab = t(tKey.toLowerCase()) || tKey;
            return (
              <button key={tKey} onClick={() => setTab(tKey)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-500 shadow-sm whitespace-nowrap
                  ${tab === tKey ? `bg-[${theme.accent}] text-[${theme.bg}]` : theme.glass}`}
                style={tab === tKey ? { backgroundColor: theme.accent, color: theme.bg } : {}}>
                {localizedTab}
              </button>
            );
          })}
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <div className="px-6 max-w-lg mx-auto">

        {/* ── HOME TAB ── */}
        {tab === "Home" && (
          <div className="animate-fade-in">
            
            {/* ANIMAL PROFILE WIDGET (Clickable) */}
            <GlassCard onClick={() => setTab("Animal")} theme={theme} className="flex justify-between items-center mb-4 p-5 group">
              <div className="flex gap-4 items-center">
                <div className={`p-3 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors`}><Icon name="heart" className={`w-6 h-6 ${theme.textMain}`} /></div>
                <div>
                  <h2 className={`${theme.textMain} font-bold text-xl tracking-tight`}>{animal.name}</h2>
                  <p className={`${theme.textSub} font-medium text-xs mt-0.5`}>{animal.species}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                 <div className="text-right">
                   <p className={`${theme.textMain} text-sm font-bold`}>{animal.weight}</p>
                   <p className={`${theme.textSub} text-[9px] uppercase tracking-widest`}>{t('weight')}</p>
                 </div>
                 <Icon name="chevronRight" className={`w-5 h-5 ${theme.textSub}`} />
              </div>
            </GlassCard>

            <ClimateOverview tempWarm={tempWarm} tempCool={tempCool} humidity={humidity} uvIndex={uvIndex} user={user} theme={theme} t={t} />

            <div className="flex gap-4 mb-8 mt-2 overflow-x-auto hide-scrollbar pb-2">
              <div className="min-w-[140px]"><MiniGlassWidget label={t('soilMoisture')} value={`${soilMoisture}%`} subValue={`${t('target')}: ${targetSoilMoisture}%`} iconName="leaf" theme={theme} /></div>
              <div className="min-w-[140px]"><MiniGlassWidget label={t('waterLevel')} value={`${waterLevel}%`} subValue={t('minMax')} iconName="waves" theme={theme} /></div>
              <div className="min-w-[140px]"><MiniGlassWidget label={t('waterPH')} value={pH} subValue="Optimal: 6.5 - 7.5" iconName="flask" theme={theme} /></div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <h2 className={`${theme.textMain} font-semibold text-xl tracking-tight`}>{t('quickActions')}</h2>
            </div>
            <div className="flex gap-3 mb-8 overflow-x-auto hide-scrollbar pb-2">
              <button onClick={() => applyPreset('day')} className={`flex-1 min-w-[100px] py-4 rounded-2xl flex flex-col items-center gap-2 ${theme.glass} active:scale-95 transition-all`}>
                <Icon name="sun" className={`w-6 h-6 ${theme.textMain}`} />
                <span className={`${theme.textMain} text-xs font-bold`}>{t('dayMode')}</span>
              </button>
              <button onClick={() => applyPreset('night')} className={`flex-1 min-w-[100px] py-4 rounded-2xl flex flex-col items-center gap-2 ${theme.glass} active:scale-95 transition-all`}>
                <Icon name="moon" className={`w-6 h-6 ${theme.textMain}`} />
                <span className={`${theme.textMain} text-xs font-bold`}>{t('nightMode')}</span>
              </button>
              <button onClick={quickMist} className={`flex-1 min-w-[100px] py-4 rounded-2xl flex flex-col items-center gap-2 ${theme.glass} active:scale-95 transition-all`}>
                <Icon name="droplet" className={`w-6 h-6 ${theme.textMain}`} />
                <span className={`${theme.textMain} text-xs font-bold`}>{t('quickMist')}</span>
              </button>
            </div>
          </div>
        )}

        {/* ── ECOSYSTEM TAB (NEW) ── */}
        {tab === "Ecosystem" && (
          <div className="animate-fade-in flex flex-col gap-4">
             <h2 className={`${theme.textMain} font-semibold text-xl tracking-tight mb-2`}>{t('ecosystem')}</h2>

             {/* Flora Catalog */}
             <div className="flex items-center justify-between">
               <h3 className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest flex items-center gap-2`}>
                 <Icon name="leaf" className="w-4 h-4" /> {t('floraCatalog')}
               </h3>
             </div>

             {plants.map(p => (
               <GlassCard key={p.id} theme={theme} className="flex justify-between items-center p-5">
                 <div className="flex gap-4 items-center">
                   <div className={`p-3 rounded-full bg-white/10`}><Icon name="leaf" className={`w-5 h-5 ${theme.textMain}`} /></div>
                   <div>
                     <h4 className={`${theme.textMain} font-bold text-md`}>{p.name}</h4>
                     <p className={`${theme.textSub} text-xs italic`}>{p.species}</p>
                   </div>
                 </div>
                 <div className="text-right">
                   <p className={`${theme.textSub} text-[9px] uppercase tracking-widest`}>{t('plantedOn')}</p>
                   <p className={`${theme.textMain} text-xs font-medium`}>{p.date}</p>
                 </div>
               </GlassCard>
             ))}

             {isAddingPlant ? (
               <GlassCard theme={theme} className="flex flex-col gap-4 mt-2">
                 <h4 className={`${theme.textMain} font-semibold text-sm`}>{t('addPlant')}</h4>
                 <input type="text" placeholder={t('plantName')} value={newPlant.name} onChange={e => setNewPlant({...newPlant, name: e.target.value})} className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-3 outline-none text-sm`} />
                 <input type="text" placeholder={t('botanicalName')} value={newPlant.species} onChange={e => setNewPlant({...newPlant, species: e.target.value})} className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-3 outline-none text-sm`} />
                 <input type="date" value={newPlant.date} onChange={e => setNewPlant({...newPlant, date: e.target.value})} className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-3 outline-none text-sm`} style={{colorScheme: theme.id === 'birch' ? 'light' : 'dark'}}/>
                 <div className="flex gap-2">
                   <button onClick={() => setIsAddingPlant(false)} className={`flex-1 py-3 rounded-xl font-bold text-sm bg-black/20 ${theme.textMain}`}>{t('back')}</button>
                   <button onClick={handleAddPlant} className={`flex-1 py-3 rounded-xl font-bold text-sm`} style={{ backgroundColor: theme.accent, color: theme.bg }}>{t('save')}</button>
                 </div>
               </GlassCard>
             ) : (
               <button onClick={() => setIsAddingPlant(true)} className={`w-full mt-2 py-3 rounded-xl font-bold text-xs border border-white/20 ${theme.textMain} hover:bg-white/10 transition-colors`}>
                 {t('addPlant')}
               </button>
             )}

             {/* Future Sections Preview */}
             <h3 className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-4 flex items-center gap-2`}>
               <Icon name="bug" className="w-4 h-4" /> {t('microfauna')}
             </h3>
             <GlassCard theme={theme} className="p-5 opacity-60">
               <p className={`${theme.textMain} text-sm font-medium`}>Springtails & Dwarf White Isopods</p>
               <p className={`${theme.textSub} text-[10px] mt-1`}>{t('comingSoon')}</p>
             </GlassCard>

             <h3 className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-4 flex items-center gap-2`}>
               <Icon name="layers" className="w-4 h-4" /> {t('substrate')}
             </h3>
             <GlassCard theme={theme} className="p-5 opacity-60">
               <p className={`${theme.textMain} text-sm font-medium`}>ABG Mix (Coco coir, sphagnum, charcoal, orchid bark, tree fern)</p>
               <p className={`${theme.textSub} text-[10px] mt-1`}>{t('comingSoon')}</p>
             </GlassCard>
          </div>
        )}

        {/* ── ANIMAL DATA TAB (Deep Dive) ── */}
        {tab === "Animal" && (
          <div className="animate-fade-in flex flex-col gap-4">
            
            {!isEditingAnimal ? (
              <>
                <GlassCard theme={theme} className="flex justify-between items-start mb-2">
                  <div className="flex gap-4 items-center">
                    <div className={`p-4 rounded-full bg-white/10`}><Icon name="heart" className={`w-8 h-8 ${theme.textMain}`} /></div>
                    <div>
                      <h2 className={`${theme.textMain} font-bold text-2xl tracking-tight`}>{animal.name}</h2>
                      <p className={`${theme.textSub} font-medium text-xs mt-0.5`}>{animal.species}</p>
                    </div>
                  </div>
                  <button onClick={() => setIsEditingAnimal(true)} className={`${theme.textSub} hover:${theme.textMain} transition-colors p-2`}>
                    <Icon name="edit" className="w-5 h-5" />
                  </button>
                </GlassCard>

                <div className="grid grid-cols-2 gap-4">
                  <GlassCard theme={theme} className="text-center p-4">
                    <p className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest`}>{t('weight')}</p>
                    <p className={`${theme.textMain} text-2xl font-light mt-1`}>{animal.weight}</p>
                  </GlassCard>
                  <GlassCard theme={theme} className="text-center p-4">
                    <p className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest`}>{t('hatchDate')}</p>
                    <p className={`${theme.textMain} text-lg font-light mt-2`}>{animal.hatchDate}</p>
                  </GlassCard>
                </div>
              </>
            ) : (
              <GlassCard theme={theme} className="flex flex-col gap-4 mb-2">
                <h2 className={`${theme.textMain} font-semibold text-lg`}>{t('editProfile')}</h2>
                <div>
                  <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-1`}>{t('name')}</label>
                  <input type="text" value={animal.name} onChange={e => setAnimal({...animal, name: e.target.value})} className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-3 outline-none text-sm`} />
                </div>
                <div>
                  <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-1`}>{t('species')}</label>
                  <input type="text" value={animal.species} onChange={e => setAnimal({...animal, species: e.target.value})} className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-3 outline-none text-sm`} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-1`}>{t('weight')}</label>
                    <input type="text" value={animal.weight} onChange={e => setAnimal({...animal, weight: e.target.value})} className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-3 outline-none text-sm`} />
                  </div>
                  <div>
                    <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-1`}>{t('hatchDate')}</label>
                    <input type="date" value={animal.hatchDate} onChange={e => setAnimal({...animal, hatchDate: e.target.value})} className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-3 outline-none text-sm`} style={{colorScheme: theme.id === 'birch' ? 'light' : 'dark'}}/>
                  </div>
                </div>
                <button onClick={() => setIsEditingAnimal(false)} className={`w-full mt-2 py-3 rounded-xl font-bold text-sm`} style={{ backgroundColor: theme.accent, color: theme.bg }}>
                  {t('saveProfile')}
                </button>
              </GlassCard>
            )}

            {/* FEEDING CALENDAR */}
            <h3 className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-4 ml-1 flex items-center gap-2`}>
              <Icon name="calendar" className="w-4 h-4" /> {t('feedingLog')}
            </h3>
            
            <GlassCard theme={theme} className="flex flex-col gap-2">
              <div className="flex items-center justify-between mb-2">
                <span className={`${theme.textMain} font-semibold text-lg capitalize`}>{new Date(currentYear, currentMonth).toLocaleString(lang === 'es' ? 'es-ES' : 'en-US', { month: 'long', year: 'numeric' })}</span>
                <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className={`bg-transparent ${theme.textSub} outline-none text-sm font-medium`} style={{colorScheme: theme.id === 'birch' ? 'light' : 'dark'}}/>
              </div>
              
              <div className="grid grid-cols-7 gap-1 text-center mb-4">
                {t('daysOfWeek').map((d, idx) => <div key={idx} className={`${theme.textSub} text-[9px] font-bold`}>{d}</div>)}
                {calendarDays.map((d, i) => {
                  if (!d) return <div key={i} />;
                  const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                  const hasFeeding = feedings.some(f => f.date === dateStr);
                  const isSelected = selectedDate === dateStr;
                  return (
                    <div key={i} onClick={() => setSelectedDate(dateStr)} className={`p-2 rounded-xl cursor-pointer transition-colors relative flex justify-center items-center ${isSelected ? `font-bold` : `hover:bg-white/10 ${theme.textMain}`}`} style={isSelected ? {backgroundColor: theme.accent, color: theme.bg} : {}}>
                      <span className="text-sm">{d}</span>
                      {hasFeeding && !isSelected && <div className={`absolute bottom-1 w-1 h-1 rounded-full`} style={{backgroundColor: theme.accent}}/>}
                      {hasFeeding && isSelected && <div className={`absolute bottom-1 w-1 h-1 rounded-full`} style={{backgroundColor: theme.bg}}/>}
                    </div>
                  );
                })}
              </div>

              <div className={`p-4 rounded-2xl ${theme.inputBg}`}>
                <h4 className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest mb-3`}>{new Date(selectedDate).toLocaleDateString()}</h4>
                {feedings.filter(f => f.date === selectedDate).length > 0 ? (
                  <ul className="flex flex-col gap-2">
                    {feedings.filter(f => f.date === selectedDate).map((f, i) => (
                      <li key={i} className={`flex items-center gap-2 ${theme.textMain} text-sm font-medium`}><Icon name="clipboard" className="w-4 h-4 opacity-50" /> {f.food}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={`${theme.textSub} text-xs italic`}>{t('noMeals')}</p>
                )}
                
                {newMealMode ? (
                  <form onSubmit={addMeal} className="mt-4 flex gap-2">
                    <input autoFocus type="text" placeholder={t('whatEaten')} value={newMealText} onChange={e => setNewMealText(e.target.value)} className={`flex-1 bg-black/20 ${theme.textMain} rounded-lg p-2 outline-none text-xs`} />
                    <button type="submit" className={`px-3 py-2 rounded-lg font-bold text-xs`} style={{ backgroundColor: theme.accent, color: theme.bg }}>{t('save')}</button>
                  </form>
                ) : (
                  <button onClick={() => setNewMealMode(true)} className={`w-full mt-4 py-2 rounded-lg font-bold text-xs border border-white/20 ${theme.textMain} hover:bg-white/10 transition-colors`}>
                    {t('logMeal')}
                  </button>
                )}
              </div>
            </GlassCard>

            {/* MAINTENANCE CHECKLIST */}
            <h3 className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-4 ml-1 flex items-center gap-2`}>
              <Icon name="info" className="w-4 h-4" /> {t('maintenance')}
            </h3>
            
            <GlassCard theme={theme} className="flex flex-col gap-4">
              {checklist.map((task) => (
                <label key={task.id} className="flex items-center gap-4 cursor-pointer group">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${task.done ? 'bg-green-500 border-green-500' : 'border-white/30 bg-white/5 group-hover:border-white/50'}`}>
                    {task.done && <Icon name="sun" className="w-3 h-3 text-white" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={task.done} onChange={() => toggleTask(task.id)} />
                  <span className={`${theme.textMain} text-sm font-medium ${task.done ? 'line-through opacity-50' : ''}`}>{task.isCustom ? task.text : t(task.text)}</span>
                </label>
              ))}
              
              <form onSubmit={addTask} className="mt-2 flex gap-2 border-t border-current opacity-80 pt-4">
                <input type="text" placeholder={t('addTask')} value={newTaskText} onChange={e => setNewTaskText(e.target.value)} className={`flex-1 bg-transparent ${theme.textMain} placeholder:text-current placeholder:opacity-50 outline-none text-sm`} />
                <button type="submit" disabled={!newTaskText.trim()} className={`p-1.5 rounded-md ${theme.textMain} opacity-50 hover:opacity-100 disabled:opacity-20`}><Icon name="plus" className="w-5 h-5" /></button>
              </form>
            </GlassCard>
          </div>
        )}

        {/* ── CONTROLS TAB ── */}
        {tab === "Controls" && (
          <div className="animate-fade-in">
             <div className="flex items-center justify-between mb-5">
              <h2 className={`${theme.textMain} font-semibold text-xl tracking-tight`}>{t('deviceControl')}</h2>
              <span className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest`}>{activeDeviceCount} {t('active')}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <DeviceCard label="Water Mister" mode={modes.mister} on={controls.misterOn} onToggle={() => toggleDevice('misterOn', 'mister')} onModeToggle={() => cycleMode('mister')} iconName="wind" disabled={isStale} theme={theme} />
              <DeviceCard label="Heat Mat" mode={modes.heat} on={controls.heatOn} onToggle={() => toggleDevice('heatOn', 'heat')} onModeToggle={() => cycleMode('heat')} iconName="flame" disabled={isStale} theme={theme} />
              <DeviceCard label="UV Light" mode={modes.uv} on={controls.uvOn} onToggle={() => toggleDevice('uvOn', 'uv')} onModeToggle={() => cycleMode('uv')} iconName="sun" disabled={isStale} theme={theme} />
              <DeviceCard label="LED Light" mode={modes.led} on={controls.ledOn} onToggle={() => toggleDevice('ledOn', 'led')} onModeToggle={() => cycleMode('led')} iconName="lightbulb" disabled={isStale} theme={theme} />
              
              <div className="col-span-2 mt-4 flex items-center justify-between mb-2">
                <h2 className={`${theme.textMain} font-semibold text-xl tracking-tight`}>{t('envTargets')}</h2>
              </div>

              {controls.heatOn && <SliderWidget label={`${t('target')} Temp`} value={targetTemp} min={18} max={32} unit="°C" onChange={setTargetTemp} iconName="thermometer" theme={theme} />}
              {controls.misterOn && (
                <>
                  <SliderWidget label={`${t('target')} ${t('humidity')}`} value={targetHumidity} min={40} max={100} unit="%" onChange={setTargetHumidity} iconName="droplet" theme={theme} />
                  <SliderWidget label={`${t('target')} Moisture`} value={targetSoilMoisture} min={30} max={90} unit="%" onChange={setTargetSoilMoisture} iconName="leaf" theme={theme} />
                </>
              )}
              {controls.uvOn && <SliderWidget label="UV Intensity" value={uvIntensity} min={0} max={100} unit="%" onChange={setUvIntensity} iconName="sun" theme={theme} />}
              {controls.ledOn && <SliderWidget label="LED Brightness" value={ledBrightness} min={0} max={100} unit="%" onChange={setLedBrightness} iconName="lightbulb" theme={theme} />}
            </div>
          </div>
        )}

        {/* ── MEASUREMENTS TAB ── */}
        {tab === "Measurements" && (
          <div className="animate-fade-in flex flex-col gap-4">
            
            {/* EXPANDED STABILITY SCORE */}
            <GlassCard theme={theme} className="flex flex-col gap-4 mb-2">
              <div className="flex justify-between items-center">
                <div>
                   <h2 className={`${theme.textMain} font-bold text-2xl tracking-tight`}>{t('stabilityScore')}</h2>
                   <p className={`${theme.textSub} font-medium text-xs mt-0.5`}>{t('stabilitySub')}</p>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-green-400 flex items-center justify-center bg-black/20 shadow-[0_0_15px_rgba(74,222,128,0.2)]">
                  <span className={`${theme.textMain} font-bold text-xl`}>98%</span>
                </div>
              </div>
              <div className={`grid grid-cols-2 gap-3 pt-4 border-t border-current opacity-80`}>
                 <div>
                   <p className={`${theme.textSub} text-[9px] uppercase tracking-widest`}>{t('tempVar')}</p>
                   <p className={`${theme.textMain} font-bold text-sm`}>±0.4°C</p>
                 </div>
                 <div>
                   <p className={`${theme.textSub} text-[9px] uppercase tracking-widest`}>{t('humAdherence')}</p>
                   <p className={`${theme.textMain} font-bold text-sm`}>99.2%</p>
                 </div>
                 <div className="col-span-2">
                   <p className={`${theme.textSub} text-[9px] uppercase tracking-widest`}>{t('lightCycle')}</p>
                   <p className={`${theme.textMain} font-bold text-sm`}>100% (12h 0m)</p>
                 </div>
              </div>
            </GlassCard>

            <div className="flex items-center justify-between mb-2 mt-4">
              <div>
                <h2 className={`${theme.textMain} font-semibold text-xl tracking-tight`}>{t('dataAnalytics')}</h2>
                <p className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-1`}>{new Date().toLocaleDateString()}</p>
              </div>
              <div className="flex bg-black/10 rounded-full p-1 border border-white/10">
                {["Day", "Week", "Month"].map(r => (
                  <button key={r} onClick={() => setChartTimeRange(r)}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all
                      ${chartTimeRange === r ? `shadow-md` : `${theme.textMain} opacity-60`}`}
                    style={chartTimeRange === r ? { backgroundColor: theme.accent, color: theme.bg } : {}}>
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <h3 className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-2 ml-1`}>{t('atmospheric')}</h3>
            <BarChartWidget title={t('temp')} data={tempHistory} theme={theme} iconName="thermometer" unit="°C" />
            <BarChartWidget title={t('humidity')} data={humHistory} theme={theme} iconName="droplet" unit="%" />
            
            <h3 className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-4 ml-1`}>{t('subAndWater')}</h3>
            <BarChartWidget title={t('soilMoisture')} data={soilHistory} theme={theme} iconName="leaf" unit="%" />
          </div>
        )}

        {/* ── SCHEDULES TAB ── */}
        {tab === "Schedules" && (
          <div className="flex flex-col gap-5 animate-fade-in">
            <h3 className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest ml-1 mb-1`}>{t('sunCycle')}</h3>
            <div className="grid grid-cols-2 gap-4 mb-2">
              <div className={`${theme.glass} rounded-[28px] p-5 flex flex-col items-center gap-3`}>
                <Icon name="sunrise" className={`w-8 h-8 ${theme.textMain}`} />
                <span className={`${theme.textMain} font-semibold text-sm tracking-tight`}>{t('sunriseSim')}</span>
                <input type="time" value={sunriseTime} onChange={e=>setSunriseTime(e.target.value)} 
                  className={`bg-black/20 text-center rounded-xl p-2 w-full ${theme.textMain} font-light outline-none`} 
                  style={{colorScheme: theme.id === 'birch' ? 'light' : 'dark'}}/>
              </div>
              <div className={`${theme.glass} rounded-[28px] p-5 flex flex-col items-center gap-3`}>
                <Icon name="sunset" className={`w-8 h-8 ${theme.textMain}`} />
                <span className={`${theme.textMain} font-semibold text-sm tracking-tight`}>{t('sunsetSim')}</span>
                <input type="time" value={sunsetTime} onChange={e=>setSunsetTime(e.target.value)} 
                  className={`bg-black/20 text-center rounded-xl p-2 w-full ${theme.textMain} font-light outline-none`} 
                  style={{colorScheme: theme.id === 'birch' ? 'light' : 'dark'}}/>
              </div>
            </div>

            <h3 className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest ml-1 mb-1 mt-2`}>{t('deviceTimers')}</h3>
            <ScheduleWidget label="Water Mister" on={misterOnTime} off={misterOffTime} onChangeOn={setMisterOnTime} onChangeOff={setMisterOffTime} iconName="wind" theme={theme} t={t} />
            <ScheduleWidget label="Heat Mat" on={heatOnTime} off={heatOffTime} onChangeOn={setHeatOnTime} onChangeOff={setHeatOffTime} iconName="flame" theme={theme} t={t} />
            <ScheduleWidget label="UV Light" on={uvOnTime} off={uvOffTime} onChangeOn={setUvOnTime} onChangeOff={setUvOffTime} iconName="sun" theme={theme} t={t} />
          </div>
        )}

        {/* ── ALERTS TAB ── */}
        {tab === "Alerts" && (
          <div className="flex flex-col gap-4 animate-fade-in">
            {alerts.map(({ id, type, msg, time }) => (
              <GlassCard key={id} theme={theme} className="flex items-start gap-4">
                <div className="mt-1"><Icon name={type === 'warning' ? 'alert' : 'info'} className={`w-6 h-6 ${theme.textMain}`} /></div>
                <div>
                  <p className={`${theme.textMain} font-semibold text-sm leading-snug tracking-tight`}>{msg}</p>
                  <p className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mt-2`}>{time}</p>
                </div>
              </GlassCard>
            ))}
            
            <GlassCard theme={theme} className="mt-4">
              <p className={`${theme.textSub} font-bold text-[10px] uppercase tracking-widest mb-5`}>{t('sysThresholds')}</p>
              <div className="flex flex-col gap-3 text-sm">
                {[
                  { label: "Temp too high", val: ">28°C", color: "#ef4444" },
                  { label: "Temp too low", val: "<20°C", color: "#ef4444" },
                  { label: "Humidity low", val: "<55%", color: "#f59e0b" },
                  { label: "Humidity high", val: ">90%", color: "#f59e0b" },
                ].map(({ label, val, color }) => (
                  <div key={label} className={`flex justify-between items-center py-2 border-b border-current opacity-80 last:border-0 last:pb-0 transition-colors`}>
                    <span className={`${theme.textMain} font-medium`}>{label}</span>
                    <span className="font-mono text-xs px-2 py-1 rounded-lg font-bold"
                      style={{ backgroundColor: `${color}22`, color }}>{val}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}

        {/* ── HARDWARE TAB (Inside Profile) ── */}
        {tab === "Hardware" && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <h2 className={`${theme.textMain} font-semibold text-2xl mb-2 tracking-tight`}>{t('sysArch')}</h2>
            
            <GlassCard theme={theme} className="flex justify-between items-center mb-2 border-l-4 border-green-500">
              <div className="flex gap-4 items-center">
                <div className={`p-3 rounded-full bg-black/20`}><Icon name="server" className={`w-6 h-6 ${theme.textMain}`} /></div>
                <div>
                  <h3 className={`${theme.textMain} font-bold text-lg tracking-tight`}>{t('hardwareHealth')}</h3>
                  <p className={`${theme.textSub} font-medium text-xs mt-0.5`}>{t('sysOnline')}</p>
                </div>
              </div>
              <div className="text-right">
                 <p className={`${theme.textMain} text-sm font-bold text-green-400`}>100%</p>
                 <p className={`${theme.textSub} text-[9px] uppercase tracking-widest`}>{t('uptime')}</p>
              </div>
            </GlassCard>

            <GlassCard theme={theme} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl bg-white/10`}><Icon name="chip" className={`w-6 h-6 ${theme.textMain}`} /></div>
                <h3 className={`${theme.textMain} font-bold text-lg tracking-tight`}>ESP32 NodeMCU</h3>
              </div>
              <p className={`${theme.textSub} text-xs leading-relaxed`}>The logic brain. A low-power system-on-chip microcontroller with integrated Wi-Fi and dual-mode Bluetooth.</p>
              <div className={`flex gap-2 mt-2 pt-3 border-t border-current opacity-80`}>
                <span className="bg-black/20 px-2 py-1 rounded-md text-[10px] font-bold text-[#A1A896]">3.3V Logic</span>
                <span className="bg-black/20 px-2 py-1 rounded-md text-[10px] font-bold text-[#A1A896]">2.4GHz WLAN</span>
              </div>
            </GlassCard>

            <GlassCard theme={theme} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl bg-white/10`}><Icon name="thermometer" className={`w-6 h-6 ${theme.textMain}`} /></div>
                <h3 className={`${theme.textMain} font-bold text-lg tracking-tight`}>DHT22 Sensor</h3>
              </div>
              <p className={`${theme.textSub} text-xs leading-relaxed`}>High-accuracy digital temperature and humidity sensor suitable for bioactive environments.</p>
              <div className={`flex gap-2 mt-2 pt-3 border-t border-current opacity-80`}>
                <span className="bg-black/20 px-2 py-1 rounded-md text-[10px] font-bold text-[#A1A896]">-40 to 80°C</span>
                <span className="bg-black/20 px-2 py-1 rounded-md text-[10px] font-bold text-[#A1A896]">0-100% RH</span>
              </div>
            </GlassCard>

            <GlassCard theme={theme} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl bg-white/10`}><Icon name="settings" className={`w-6 h-6 ${theme.textMain}`} /></div>
                <h3 className={`${theme.textMain} font-bold text-lg tracking-tight`}>4-Channel 5V Relay</h3>
              </div>
              <p className={`${theme.textSub} text-xs leading-relaxed`}>The muscle. Isolates the 3.3V logic signals and acts as mechanical switches for high-voltage wall appliances.</p>
              <div className={`flex gap-2 mt-2 pt-3 border-t border-current opacity-80`}>
                <span className="bg-black/20 px-2 py-1 rounded-md text-[10px] font-bold text-[#A1A896]">10A 250VAC</span>
                <span className="bg-black/20 px-2 py-1 rounded-md text-[10px] font-bold text-[#A1A896]">Opto-isolated</span>
              </div>
            </GlassCard>
          </div>
        )}

        {/* ── PROFILE MENU (The Hub) ── */}
        {tab === "Profile" && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <h2 className={`${theme.textMain} font-semibold text-2xl mb-2 tracking-tight`}>{t('settingsProfile')}</h2>
            
            <div className={`${theme.glass} rounded-[32px] overflow-hidden`}>
              <div onClick={() => setTab("EditAccount")} className={`flex items-center gap-4 p-6 border-b border-white/10 cursor-pointer transition-colors hover:bg-white/5`}>
                <div className={`p-4 rounded-full bg-white/10`}><Icon name="user" className={`w-6 h-6 ${theme.textMain}`} /></div>
                <div className="flex-1">
                  <h3 className={`${theme.textMain} font-semibold text-lg tracking-tight`}>{t('myAccount')}</h3>
                  <p className={`${theme.textSub} font-medium text-xs mt-0.5`}>{user.email}</p>
                </div>
                <Icon name="chevronRight" className={`w-5 h-5 ${theme.textSub}`} />
              </div>

              <div onClick={() => setTab("Hardware")} className={`flex items-center gap-4 p-6 border-b border-white/10 cursor-pointer transition-colors hover:bg-white/5`}>
                <div className={`p-4 rounded-full bg-white/10`}><Icon name="chip" className={`w-6 h-6 ${theme.textMain}`} /></div>
                <div className="flex-1">
                  <h3 className={`${theme.textMain} font-semibold text-lg tracking-tight`}>{t('hardwareBlueprint')}</h3>
                  <p className={`${theme.textSub} font-medium text-xs mt-0.5`}>ESP32, Relays, & Sensors</p>
                </div>
                <Icon name="chevronRight" className={`w-5 h-5 ${theme.textSub}`} />
              </div>

              <div className={`flex items-center gap-4 p-6 border-b border-white/10 cursor-pointer transition-colors hover:bg-white/5`}>
                <div className={`p-4 rounded-full bg-white/10`}><Icon name="settings" className={`w-6 h-6 ${theme.textMain}`} /></div>
                <div className="flex-1">
                  <h3 className={`${theme.textMain} font-semibold text-lg tracking-tight`}>{t('appPrefs')}</h3>
                  <p className={`${theme.textSub} font-medium text-xs mt-0.5`}>Units, security, notifications</p>
                </div>
                <Icon name="chevronRight" className={`w-5 h-5 ${theme.textSub}`} />
              </div>
            </div>

            <button onClick={onLogout} className="w-full mt-2 py-4 rounded-2xl font-bold text-sm bg-red-500/80 backdrop-blur-md text-white shadow-lg active:scale-95 transition-transform border border-red-400/50">
              {t('secureLogOut')}
            </button>
          </div>
        )}

        {/* ── EDIT ACCOUNT SUB-MENU ── */}
        {tab === "EditAccount" && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <h2 className={`${theme.textMain} font-semibold text-2xl mb-2 tracking-tight`}>{t('myAccount')}</h2>
            <GlassCard theme={theme} className="flex flex-col gap-5">
              <div>
                <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-2`}>{t('displayName')}</label>
                <input type="text" value={user.name} onChange={e => setUser({...user, name: e.target.value})}
                  className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-4 outline-none text-sm font-semibold transition-colors border border-transparent focus:border-white/30`} />
              </div>
              <div>
                <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-2`}>{t('email')}</label>
                <input type="email" value={user.email} onChange={e => setUser({...user, email: e.target.value})}
                  className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-4 outline-none text-sm font-semibold transition-colors border border-transparent focus:border-white/30`} />
              </div>
              <div className="pt-4 border-t border-white/10">
                <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-2`}>{t('enclosureName')}</label>
                <input type="text" value={user.enclosureName} onChange={e => setUser({...user, enclosureName: e.target.value})}
                  className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-4 outline-none text-sm font-semibold transition-colors border border-transparent focus:border-white/30`} />
              </div>
              <div>
                <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-2`}>{t('hubDesig')}</label>
                <input type="text" value={user.hubName} onChange={e => setUser({...user, hubName: e.target.value})}
                  className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-4 outline-none text-sm font-semibold transition-colors border border-transparent focus:border-white/30`} />
              </div>
              <div className="pt-4 border-t border-white/10">
                <label className={`${theme.textSub} text-[10px] font-bold uppercase tracking-widest block mb-2`}>{t('changePass')}</label>
                <input type="password" placeholder="••••••••"
                  className={`w-full ${theme.inputBg} ${theme.textMain} rounded-xl p-4 outline-none text-sm font-semibold transition-colors border border-transparent focus:border-white/30`} />
              </div>
              
              <button onClick={() => setTab("Profile")} className={`w-full mt-4 py-4 rounded-xl font-bold text-sm shadow-lg transition-transform active:scale-95`} style={{ backgroundColor: theme.accent, color: theme.bg }}>
                {t('saveConfigs')}
              </button>
            </GlassCard>
          </div>
        )}

      </div>
    </div>
  );
}

// ==========================================
// 🚀 ROOT COMPONENT
// ==========================================
export default function App() {
  const [userProfile, setUserProfile] = useState(() => JSON.parse(localStorage.getItem("themestosUser")) || { name: "", email: "" });
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem("themestosAuth") === "true");
  const [themeIndex, setThemeIndex] = useState(() => {
    const saved = localStorage.getItem("themestosThemeIdx");
    return saved !== null ? parseInt(saved, 10) : 1; 
  });
  const [lang, setLang] = useState(() => localStorage.getItem("themestosLang") || "en");

  useEffect(() => localStorage.setItem("themestosThemeIdx", themeIndex.toString()), [themeIndex]);
  useEffect(() => localStorage.setItem("themestosLang", lang), [lang]);
  useEffect(() => localStorage.setItem("themestosUser", JSON.stringify(userProfile)), [userProfile]);

  const handleAuth = (name, email) => {
    setUserProfile({ ...userProfile, name, email });
    setIsAuthenticated(true);
    localStorage.setItem("themestosAuth", "true");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("themestosAuth");
  };

  if (!isAuthenticated) return <AuthScreen onAuth={handleAuth} themeIndex={themeIndex} setThemeIndex={setThemeIndex} lang={lang} setLang={setLang} />;
  return <Dashboard themeIndex={themeIndex} setThemeIndex={setThemeIndex} lang={lang} setLang={setLang} onLogout={handleLogout} user={userProfile} setUser={setUserProfile} />;
}