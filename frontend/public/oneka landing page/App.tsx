
import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, 
  Satellite, 
  Search, 
  Database, 
  Zap, 
  Eye, 
  ChartBar, 
  Menu,
  X,
  ArrowRight,
  Layers,
  Globe,
  AlertTriangle,
  FileText,
  Activity,
  History,
  Lock,
  Send,
  Terminal,
  Fingerprint,
  Cpu,
  Server
} from 'lucide-react';
import { 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ComposedChart,
  Bar
} from 'recharts';
import { GoogleGenerativeAI } from "@google/generative-ai";

// --- UTILS ---
const getApiKey = () => {
  try {
    return process.env.API_KEY || "";
  } catch (e) {
    console.warn("process.env is not defined");
    return "";
  }
};

// --- THEME & BRANDING ---
const OnekaLogo = ({ className = "h-8", light = false }: { className?: string; light?: boolean }) => (
  <div className={`flex items-center gap-3 ${className} transition-all duration-300 group`}>
    <svg viewBox="0 0 100 100" className="h-full w-auto shrink-0 transition-transform group-hover:rotate-180 duration-700" fill="currentColor">
      <circle cx="50" cy="50" r="46" fill="none" stroke={light ? "#00FF94" : "currentColor"} strokeWidth="8" />
      <path d="M50 22 L82 75 L18 75 Z" fill={light ? "#00FF94" : "currentColor"} />
    </svg>
    <span className="text-2xl font-bold tracking-[0.15em] uppercase leading-none">
      Onek<span className={light ? "text-green-400" : "text-white"}>a</span>
    </span>
  </div>
);

// --- AUTHENTICATION VIEW ---
const AuthView = ({ onAuth }: { onAuth: () => void }) => {
  const [loading, setLoading] = useState(false);
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onAuth();
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="hero-glow opacity-30"></div>
      <div className="glass p-10 rounded-[3rem] w-full max-w-md border-white/10 relative z-10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="flex flex-col items-center mb-10">
          <OnekaLogo className="h-10 mb-4" light />
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500">Official OAG Portal</h2>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-4">Authorized ID</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                type="text" 
                defaultValue="oag-officer-729"
                className="w-full bg-black/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-mono focus:border-green-400 focus:outline-none transition-colors"
                placeholder="Staff Identification" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-4">Cryptographic Key</label>
            <div className="relative">
              <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                type="password" 
                defaultValue="••••••••"
                className="w-full bg-black/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-mono focus:border-green-400 focus:outline-none transition-colors"
                placeholder="Access Token" 
              />
            </div>
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-green-400 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? <Activity className="w-4 h-4 animate-spin" /> : "Initiate Terminal Access"}
          </button>
        </form>
        <div className="mt-8 text-center">
          <p className="text-[9px] text-zinc-600 leading-relaxed">
            By accessing this system you agree to the Access to Information Act (2016) and Data Protection Act (2019) protocols.
          </p>
        </div>
      </div>
    </div>
  );
};

// --- DASHBOARD VIEW ---
const AIAgentChat = ({ project }: { project: any }) => {
  const [query, setQuery] = useState("");
  const [chat, setChat] = useState<{role: string, text: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const askAgent = async () => {
    if (!query) return;
    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    setChat(prev => [...prev, {role: 'user', text: query}]);
    const currentQuery = query;
    setQuery("");
    setIsTyping(true);

    try {
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Auditor context: ${JSON.stringify(project)}. Question: ${currentQuery}`,
        config: {
          systemInstruction: "You are the Oneka AI Agent. Your objective is to provide forensic analysis of infrastructure projects for the Auditor General. Discuss Article 229, IFMIS data, and Section 106B evidence. Be concise, technical, and alert-oriented."
        }
      });
      setChat(prev => [...prev, {role: 'ai', text: result.text}]);
    } catch (e) {
      setChat(prev => [...prev, {role: 'ai', text: "Forensic link interrupted. Verify API credentials."}]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full glass border-l border-white/5">
      <div className="p-4 border-b border-white/5 flex items-center gap-2 bg-black/20">
        <Terminal className="w-4 h-4 text-green-400" />
        <span className="text-[10px] font-black uppercase tracking-widest">Consult Agent Auditor C</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-[11px]">
        {chat.length === 0 && (
          <div className="text-zinc-600 italic">"Select a project anomaly to begin deep-reasoning."</div>
        )}
        {chat.map((msg, i) => (
          <div key={i} className={`p-3 rounded-xl ${msg.role === 'user' ? 'bg-green-500/10 border border-green-500/20 text-green-100' : 'bg-white/5 text-zinc-400'}`}>
            <span className="font-black mr-2 uppercase">{msg.role === 'user' ? '> AUDITOR' : '> AGENT_C'}:</span>
            {msg.text}
          </div>
        ))}
        {isTyping && <div className="text-green-400 animate-pulse">&gt; reasoning...</div>}
      </div>
      <div className="p-4 border-t border-white/5 bg-black/40">
        <div className="relative">
          <input 
            type="text" 
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && askAgent()}
            className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-xs font-mono focus:border-green-400 focus:outline-none"
            placeholder="Ask about project divergence..."
          />
          <button onClick={askAgent} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-400">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const DashboardView = ({ onLogout }: { onLogout: () => void }) => {
  const [selectedId, setSelectedId] = useState('prj-729');
  
  const projects = {
    'prj-729': {
      id: 'GIT-HEALTH-001',
      name: 'Gituamba Health Center',
      county: 'Kiambu',
      status: 'CRITICAL ANOMALY',
      riskScore: 98,
      disbursed: 'KES 304,000,000',
      actualProgress: '8.2%',
      expectedProgress: '85.0%',
      divergence: '76.8%',
      lastUpdate: '2026-01-20',
      evidence: ['SENTINEL-1_SAR', 'SENTINEL-2_OPTICAL'],
      chartData: [
        { month: 'Jan', spend: 10, reality: 5 },
        { month: 'Feb', spend: 35, reality: 8 },
        { month: 'Mar', spend: 65, reality: 8 },
        { month: 'Apr', spend: 85, reality: 8 },
        { month: 'May', spend: 98, reality: 8.2 },
      ]
    },
    'prj-482': {
      id: 'MB-BRIDGE-048',
      name: 'Mombasa Gate Bridge',
      county: 'Mombasa',
      status: 'STALLED',
      riskScore: 45,
      disbursed: 'KES 938,000,000',
      actualProgress: '2.1%',
      expectedProgress: '15.0%',
      divergence: '12.9%',
      lastUpdate: '2026-01-15',
      evidence: ['IFMIS_LOGS', 'MAXAR_TASKING'],
      chartData: [
        { month: 'Jan', spend: 1, reality: 1 },
        { month: 'Feb', spend: 2, reality: 1.5 },
        { month: 'Mar', spend: 5, reality: 2 },
        { month: 'Apr', spend: 12, reality: 2.1 },
        { month: 'May', spend: 15, reality: 2.1 },
      ]
    }
  };

  const project = projects[selectedId as keyof typeof projects];

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col text-zinc-300 font-mono">
      {/* HUD Header */}
      <header className="h-16 glass border-b border-white/5 flex items-center justify-between px-6 shrink-0 relative z-20">
        <div className="flex items-center gap-8">
          <OnekaLogo className="h-6" light />
          <div className="h-8 w-px bg-white/10"></div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <Activity className="w-3 h-3 text-green-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Sys_Status: Active</span>
            </div>
            <div className="flex items-center gap-2">
              <History className="w-3 h-3 text-zinc-500" />
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Last_Scan: 4m ago</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-[10px] text-zinc-500">
            OFFICER: <span className="text-white">OAG_729</span>
          </div>
          <button onClick={onLogout} className="text-[10px] font-black text-zinc-500 hover:text-white transition uppercase">Logout</button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Agents */}
        <aside className="w-64 border-r border-white/5 flex flex-col p-4 bg-black/40 shrink-0">
          <div className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-6 px-2">Active Multi-Agents</div>
          <div className="space-y-4">
            {[
              { id: 'A', name: 'Scout', task: 'SCRAPING_COB', color: 'text-blue-400', progress: 82 },
              { id: 'B', name: 'Visionary', task: 'RADAR_REASONING', color: 'text-green-400', progress: 45 },
              { id: 'C', name: 'Auditor', task: 'VERDICT_PENDING', color: 'text-purple-400', progress: 12 }
            ].map(agent => (
              <div key={agent.id} className="glass p-4 rounded-2xl border-white/5 hover:border-white/10 transition">
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[9px] font-black ${agent.color}`}>AGENT_{agent.id}</span>
                  <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></div>
                </div>
                <div className="text-xs font-bold text-white mb-1">{agent.name}</div>
                <div className="text-[9px] text-zinc-500 mb-3">{agent.task}</div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className={`h-full bg-current ${agent.color}`} style={{width: `${agent.progress}%`}}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto p-4 glass rounded-2xl border-white/5">
            <div className="text-[10px] font-bold text-white mb-2">System Diagnostics</div>
            <div className="space-y-1">
              <div className="flex justify-between text-[8px] uppercase"><span>Uptime</span><span className="text-green-400">99.9%</span></div>
              <div className="flex justify-between text-[8px] uppercase"><span>Latency</span><span className="text-green-400">42ms</span></div>
              <div className="flex justify-between text-[8px] uppercase"><span>ML Confidence</span><span className="text-green-400">89%</span></div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col p-6 gap-6 overflow-y-auto bg-grid">
          {/* Top Row: Map & Risk */}
          <div className="grid grid-cols-12 gap-6 h-[500px] shrink-0">
            <div className="col-span-8 relative">
              <div className="absolute inset-0 bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
                <div className="w-full h-full bg-black relative flex items-center justify-center opacity-80">
                  <Globe className="w-96 h-96 text-zinc-900/50 animate-pulse" />
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                  
                  {/* Map Blips */}
                  <div onClick={() => setSelectedId('prj-729')} className={`absolute top-1/4 left-1/3 cursor-pointer group`}>
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-ping absolute"></div>
                    <div className="w-3 h-3 bg-red-500 rounded-full border-2 border-white relative"></div>
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 glass px-3 py-1 rounded-lg text-[8px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow-2xl z-10">
                      GITUAMBA HEALTH (CRITICAL)
                    </div>
                  </div>
                  <div onClick={() => setSelectedId('prj-482')} className={`absolute bottom-1/3 right-1/4 cursor-pointer group`}>
                    <div className="w-3 h-3 bg-amber-500 rounded-full animate-ping absolute"></div>
                    <div className="w-3 h-3 bg-amber-500 rounded-full border-2 border-white relative"></div>
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 glass px-3 py-1 rounded-lg text-[8px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow-2xl z-10">
                      MOMBASA GATE BRIDGE (STALLED)
                    </div>
                  </div>
                </div>
                {/* Tactical HUD over Map */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <div className="glass px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                    <Activity className="w-3 h-3 text-green-400" /> LAT: -1.2921 | LON: 36.8219
                  </div>
                  <div className="glass px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                    <Satellite className="w-3 h-3 text-blue-400" /> SENTINEL_1_SAR_MODE: ACTIVE
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-4 flex flex-col gap-6">
              <div className={`flex-1 glass p-8 rounded-[2.5rem] flex flex-col justify-center border-l-4 ${project.riskScore > 80 ? 'border-red-500' : 'border-amber-500'}`}>
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className={`w-5 h-5 ${project.riskScore > 80 ? 'text-red-500' : 'text-amber-500'}`} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Risk Analysis Model</span>
                </div>
                <div className="text-5xl font-black text-white mb-2">{project.riskScore}%</div>
                <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-[0.2em] mb-8">Divergence Confidence</div>
                <div className="space-y-4 pt-6 border-t border-white/5">
                  <div>
                    <div className="text-[8px] uppercase text-zinc-500 mb-1">Project Identifier</div>
                    <div className="text-xs font-bold text-white">{project.name}</div>
                  </div>
                  <div>
                    <div className="text-[8px] uppercase text-zinc-500 mb-1">Forensic Status</div>
                    <div className={`text-xs font-bold ${project.riskScore > 80 ? 'text-red-500' : 'text-amber-500'}`}>{project.status}</div>
                  </div>
                </div>
              </div>
              <button className="bg-white text-black py-5 rounded-[2rem] font-black uppercase tracking-widest text-[10px] hover:bg-green-400 transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                <FileText className="w-4 h-4" /> Export Section 106B Cert
              </button>
            </div>
          </div>

          {/* Bottom Row: Charts & AI */}
          <div className="grid grid-cols-12 gap-6 min-h-[400px]">
            <div className="col-span-7 glass p-8 rounded-[2.5rem]">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">Financial Burn vs Physical Reality</h3>
                  <p className="text-[10px] text-zinc-500">Correlation of IFMIS Disbursements to SAR Surface Reflectivity</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 text-[9px] uppercase"><div className="w-2 h-2 rounded-sm bg-blue-500 opacity-20 border border-blue-500"></div> Spend</div>
                  <div className="flex items-center gap-2 text-[9px] uppercase"><div className="w-2 h-0.5 bg-red-500"></div> Reality</div>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={project.chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#111" vertical={false} />
                    <XAxis dataKey="month" stroke="#333" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#333" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{background: '#0B0F19', border: '1px solid #1C2333', borderRadius: '12px'}} />
                    <Bar dataKey="spend" fill="#3b82f6" fillOpacity={0.1} stroke="#3b82f6" strokeWidth={1} radius={[4, 4, 0, 0]} />
                    <Line type="monotone" dataKey="reality" stroke="#ef4444" strokeWidth={3} dot={{r: 4, fill: '#ef4444', strokeWidth: 0}} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-6">
              <div className="flex-1 overflow-hidden">
                <AIAgentChat project={project} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

// --- LANDING PAGE VIEW ---
const LandingPage = ({ onStart }: { onStart: () => void }) => {
  return (
    <div className="min-h-screen selection:bg-green-500/30">
      <nav className="fixed top-0 left-0 w-full z-50 py-6 px-6 glass border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <OnekaLogo className="h-8" />
          <div className="hidden md:flex items-center gap-8">
            <a href="#innovations" className="text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition">Innovation</a>
            <a href="#impact" className="text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition">Impact</a>
            <button onClick={onStart} className="bg-white text-black px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-green-400 transition-all flex items-center gap-2 group shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              OAG Portal Access <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 overflow-hidden">
          <div className="hero-glow"></div>
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none grayscale contrast-125">
             <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center" />
          </div>
          
          <div className="relative z-10 max-w-5xl">
            <div className="flex justify-center mb-8">
               <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] font-black tracking-[0.2em] text-white uppercase">System Status: Operational</span>
               </div>
            </div>
            
            <h1 className="text-5xl md:text-[7rem] font-black tracking-tighter mb-8 leading-[0.9] gradient-text italic">
              Autonomous<br />Infrastructure Audit.
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Detecting "Ghost Projects" within 48 hours. Leveraging AI and Satellite Intelligence to safeguard Kenya's <span className="text-white font-medium">KES 750 Billion</span> annual infrastructure allocation.
            </p>
            
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 justify-center">
              <button onClick={onStart} className="bg-white text-black px-10 py-5 rounded-full text-xs font-black uppercase tracking-widest flex items-center justify-center hover:bg-green-400 transition-all hover:scale-105 active:scale-95 group shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                Launch Truth Engine <Terminal className="ml-3 w-4 h-4" />
              </button>
              <button className="glass px-10 py-5 rounded-full text-xs font-black uppercase tracking-widest flex items-center justify-center hover:bg-white/10 transition group border-white/10">
                Read Roadmap (v1.0) <FileText className="ml-3 w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="absolute bottom-10 left-0 w-full flex justify-center opacity-50">
             <div className="flex gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-zinc-600 animate-pulse">
                <span>Scroll for Intelligence</span>
                <span>↓</span>
             </div>
          </div>
        </section>

        {/* Impact Ticker Section */}
        <section id="impact" className="py-24 bg-black border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
             <div className="text-center mb-16">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-4">The Problem Statement</h3>
                <div className="text-2xl md:text-4xl font-bold text-white max-w-4xl mx-auto leading-tight">
                  <span className="text-red-500">30-40%</span> of infrastructure projects experience significant delays or exist only on paper.
                </div>
             </div>
             
             <div className="grid md:grid-cols-4 gap-8">
               {[
                 { label: "Annual Allocation", value: "KES 750B", sub: "At Risk" },
                 { label: "Audit Cycle", value: "48 Hours", sub: "Down from 24 Months" },
                 { label: "Cost Efficiency", value: "99%", sub: "Vs Traditional Audit" },
                 { label: "Target ROI", value: "130:1", sub: "Recovery Potential" }
               ].map((stat, i) => (
                 <div key={i} className="p-8 glass rounded-3xl border-white/5 hover:border-white/20 transition group">
                   <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-2">{stat.label}</div>
                   <div className="text-4xl font-black font-mono text-white mb-2 group-hover:text-green-400 transition-colors">{stat.value}</div>
                   <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-wide">{stat.sub}</div>
                 </div>
               ))}
             </div>
          </div>
        </section>

        {/* Core Innovations Section */}
        <section id="innovations" className="py-40 bg-[#050505]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-20">
              <div className="md:w-1/3">
                <div className="sticky top-32">
                  <div className="inline-block px-3 py-1 rounded bg-green-500/10 border border-green-500/20 text-[9px] font-black text-green-400 uppercase tracking-[0.3em] mb-8">
                    Core Innovation
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-tight">
                    Breakthrough<br />Capabilities.
                  </h2>
                  <p className="text-zinc-400 font-light leading-relaxed mb-8">
                    ONEKA AI consolidates fragmented government data to provide real-time project monitoring. We introduce three breakthrough capabilities to the Office of the Auditor General.
                  </p>
                  <div className="p-6 glass rounded-2xl border-l-4 border-green-500">
                     <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Target Partner</div>
                     <div className="flex items-center gap-3 text-white font-bold">
                        <ShieldCheck className="w-5 h-5 text-white" />
                        Kenya Office of the Auditor General (OAG)
                     </div>
                  </div>
                </div>
              </div>
              
              <div className="md:w-2/3 space-y-12">
                {[
                  {
                    title: "Interoperability Layer",
                    desc: "A concordance database unifying data from PPIP (Procurement), IFMIS (Finance), and KMHFL (Geolocation) using AI-powered entity resolution.",
                    icon: <Server className="w-6 h-6 text-blue-400" />
                  },
                  {
                    title: "Predictive Analytics",
                    desc: "Machine learning models trained on historical satellite archives (2020-2023) to predict project failures 12-18 months before traditional detection.",
                    icon: <Cpu className="w-6 h-6 text-purple-400" />
                  },
                  {
                    title: "Satellite Verification",
                    desc: "Multi-layer analysis (Sentinel-1 SAR & Sentinel-2) providing immutable evidence of construction progress, penetrating cloud cover and smoke.",
                    icon: <Satellite className="w-6 h-6 text-green-400" />
                  }
                ].map((item, i) => (
                  <div key={i} className="group relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-white/10 to-transparent rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition duration-700"></div>
                    <div className="relative glass p-10 rounded-[2.5rem] border border-white/5 flex gap-8">
                       <div className="shrink-0 w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500">
                          {item.icon}
                       </div>
                       <div>
                          <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                          <p className="text-zinc-400 leading-relaxed font-light">{item.desc}</p>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black border-t border-white/5 pt-32 pb-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-start mb-20">
              <div className="mb-10 md:mb-0">
                <OnekaLogo className="h-10 mb-8" />
                <p className="text-zinc-500 max-w-sm font-light leading-relaxed text-sm">
                  Engineering radical transparency for the Republic of Kenya. Reactivating capital through autonomous geospatial auditing.
                </p>
              </div>
              <div className="flex gap-12 md:gap-24">
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-6">System</h4>
                  <ul className="space-y-4 text-xs text-zinc-500 font-bold">
                    <li><a href="#" className="hover:text-white transition">Dashboard</a></li>
                    <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                    <li><a href="#" className="hover:text-white transition">API Status</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-6">Legal</h4>
                  <ul className="space-y-4 text-xs text-zinc-500 font-bold">
                    <li><a href="#" className="hover:text-white transition">Article 229</a></li>
                    <li><a href="#" className="hover:text-white transition">Section 106B</a></li>
                    <li><a href="#" className="hover:text-white transition">Data Protection</a></li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-zinc-700">
              <p>© 2026 ONEKA AI DEVELOPMENT TEAM</p>
              <p className="mt-4 md:mt-0">VERSION 1.0 (MVP)</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

// --- MAIN APP ENTRY ---
export default function App() {
  const [view, setView] = useState<'landing' | 'auth' | 'dashboard'>('landing');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="text-white selection:bg-green-500/30 selection:text-green-100 min-h-screen">
      <div className="scanline"></div>
      
      {view === 'landing' && <LandingPage onStart={() => setView('auth')} />}
      {view === 'auth' && <AuthView onAuth={() => setView('dashboard')} />}
      {view === 'dashboard' && <DashboardView onLogout={() => setView('landing')} />}
    </div>
  );
}
