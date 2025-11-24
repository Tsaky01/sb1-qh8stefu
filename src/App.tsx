import React, { useState, useEffect, useRef } from 'react';
import { 
  Cpu, 
  Battery, 
  Zap, 
  Users, 
  Briefcase, 
  Code2, 
  PenTool, 
  ArrowRight, 
  CheckCircle2, 
  Download, 
  BarChart3, 
  ShieldCheck, 
  Clock,
  TrendingUp,
  Laptop,
  Play,
  Pause,
  RotateCcw,
  Video,
  Mic,
  Wifi,
  X,
  Building2,
  AlertTriangle,
  ChevronRight,
  Lock,
  Mail,
  Sparkles,
  Loader2
} from 'lucide-react';

// --- API Configuration ---
const apiKey = ""; // API Key injected by environment

// --- Helper Components ---

const Toast = ({ message, onClose }) => (
  <div className="fixed bottom-20 right-6 bg-white text-black px-6 py-3 rounded-lg shadow-2xl border border-gray-200 flex items-center space-x-3 z-[100] animate-in slide-in-from-bottom-5 fade-in duration-300">
    <div className="bg-green-500 rounded-full p-1">
        <CheckCircle2 className="w-4 h-4 text-white" />
    </div>
    <span className="font-medium text-sm">{message}</span>
    <button onClick={onClose} className="ml-4 text-gray-400 hover:text-black"><X className="w-4 h-4" /></button>
  </div>
);

const Header = () => (
  <header className="flex items-center justify-between px-8 py-6 bg-black border-b border-gray-800 sticky top-0 z-50">
    <div className="flex items-center space-x-3">
      <div className="w-10 h-10 bg-white flex items-center justify-center rounded-sm">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" className="w-8 h-8 text-black fill-black">
          <path d="M2 12l10-10 10 10-10 10z" />
        </svg>
      </div>
      <div>
        <h1 className="text-xl font-bold text-white tracking-wide">AMD <span className="font-light text-gray-300">AI Workforce Advisor</span></h1>
      </div>
    </div>
    <div className="hidden md:flex space-x-6 text-sm font-medium text-gray-400">
      <span className="hover:text-white cursor-pointer transition">Solution Overview</span>
      <span className="hover:text-white cursor-pointer transition">Ryzen AI PRO</span>
      <span className="hover:text-white cursor-pointer transition">Contact Sales</span>
    </div>
  </header>
);

const Hero = ({ onStart }) => (
  <section className="relative min-h-[80vh] flex items-center justify-center bg-neutral-950 overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600 rounded-full blur-[128px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-700 rounded-full blur-[128px]"></div>
    </div>

    <div className="relative z-10 text-center max-w-4xl px-6">
      <div className="inline-flex items-center px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs font-semibold tracking-wider mb-6 uppercase">
        New Commercial Solution
      </div>
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
        Stop Guessing.<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">Start Optimizing.</span>
      </h1>
      <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
        The AI PC era is here. Map your workforce to the right AMD Ryzen™ AI PRO devices to maximize ROI, security, and productivity.
      </p>
      <button 
        onClick={onStart}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-white/10 border border-white/20 rounded hover:bg-white hover:text-black hover:border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-white"
      >
        Start Fleet Audit
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </section>
);

const CompanyInput = ({ data, setData, onNext }) => {
  return (
    <section className="min-h-screen bg-black text-white py-20 px-6 animate-in fade-in duration-500">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
           <h2 className="text-3xl font-bold mb-4">Organization Profile</h2>
           <p className="text-gray-400">Tell us about your organization so we can calculate precise ROI and fleet recommendations.</p>
        </div>
        
        <div className="space-y-6 bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800">
            {/* Company Name */}
            <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Company Name</label>
                <div className="relative">
                    <Building2 className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                    <input 
                        type="text" 
                        value={data.name}
                        onChange={(e) => setData({...data, name: e.target.value})}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                        placeholder="e.g. Acme Corp"
                    />
                </div>
            </div>

            {/* Industry & Fleet Size Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-bold text-gray-300 mb-2">Industry</label>
                    <select 
                        value={data.industry}
                        onChange={(e) => setData({...data, industry: e.target.value})}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-orange-500 transition-colors appearance-none"
                    >
                        <option value="Tech">Technology / SaaS</option>
                        <option value="Finance">Finance / Banking</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Creative">Media & Creative</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-300 mb-2">Total PC Fleet Size</label>
                    <div className="relative">
                        <Laptop className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                        <input 
                            type="number" 
                            value={data.fleetSize}
                            onChange={(e) => setData({...data, fleetSize: parseInt(e.target.value) || 0})}
                            className="w-full bg-neutral-800 border border-neutral-700 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                            placeholder="e.g. 500"
                        />
                    </div>
                </div>
            </div>
        </div>

        <div className="mt-8 flex justify-end">
             <button 
                onClick={onNext}
                disabled={!data.name || data.fleetSize < 1}
                className={`flex items-center px-8 py-4 rounded font-bold transition-all ${(!data.name || data.fleetSize < 1) ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed' : 'bg-white text-black hover:bg-gray-200'}`}
             >
                Next: Pain Points
                <ChevronRight className="ml-2 w-5 h-5" />
             </button>
        </div>
      </div>
    </section>
  );
};

const PainPointsInput = ({ data, setData, onNext, onBack }) => {
  const togglePoint = (point) => {
      const newPoints = data.painPoints.includes(point) 
        ? data.painPoints.filter(p => p !== point)
        : [...data.painPoints, point];
      setData({...data, painPoints: newPoints});
  };

  const points = [
      { id: 'battery', label: 'Battery Anxiety', desc: 'Mobile workers running out of power mid-day.', icon: Battery },
      { id: 'security', label: 'Security Compliance', desc: 'Concerns about data breaches or physical device theft.', icon: ShieldCheck },
      { id: 'compile', label: 'Slow Compile Times', desc: 'Developers waiting too long for builds to finish.', icon: Clock },
      { id: 'ai', label: 'AI Readiness', desc: 'Need to prepare fleet for Copilot+ and local LLMs.', icon: Zap },
      { id: 'fan', label: 'Noise & Heat', desc: 'Devices running hot and loud during Teams calls.', icon: AlertTriangle },
      { id: 'cost', label: 'Rising TCO', desc: 'Maintenance and energy costs are too high.', icon: TrendingUp },
  ];

  return (
     <section className="min-h-screen bg-black text-white py-20 px-6 animate-in fade-in duration-500">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
           <h2 className="text-3xl font-bold mb-4">Current Challenges</h2>
           <p className="text-gray-400">Select the top challenges your IT organization faces today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {points.map(p => (
                <div 
                    key={p.id}
                    onClick={() => togglePoint(p.id)}
                    className={`p-6 rounded-xl border cursor-pointer transition-all flex items-start space-x-4 ${data.painPoints.includes(p.id) ? 'bg-orange-900/20 border-orange-500' : 'bg-neutral-900 border-neutral-800 hover:border-neutral-600'}`}
                >
                    <div className={`p-2 rounded-lg ${data.painPoints.includes(p.id) ? 'bg-orange-500 text-white' : 'bg-neutral-800 text-gray-400'}`}>
                        <p.icon className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className={`font-bold mb-1 ${data.painPoints.includes(p.id) ? 'text-white' : 'text-gray-300'}`}>{p.label}</h3>
                        <p className="text-sm text-gray-500">{p.desc}</p>
                    </div>
                    {data.painPoints.includes(p.id) && <CheckCircle2 className="w-6 h-6 text-orange-500 ml-auto" />}
                </div>
            ))}
        </div>

        <div className="flex justify-between">
            <button onClick={onBack} className="text-gray-500 hover:text-white px-6 py-3">Back</button>
            <button 
                onClick={onNext}
                className="flex items-center px-8 py-4 bg-white text-black rounded font-bold hover:bg-gray-200 transition-all"
             >
                Next: Workforce Map
                <ChevronRight className="ml-2 w-5 h-5" />
             </button>
        </div>
      </div>
    </section>
  );
};

const InputSlider = ({ label, description, icon: Icon, value, onChange, colorClass, maxAllowed }) => (
  <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg hover:border-neutral-700 transition-colors">
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center space-x-3">
        <div className={`p-3 rounded-lg ${colorClass} bg-opacity-10`}>
          <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{label}</h3>
          <p className="text-sm text-gray-400 max-w-sm">{description}</p>
        </div>
      </div>
      <span className="text-2xl font-mono font-bold text-white w-16 text-right">{value}%</span>
    </div>
    <input 
      type="range" 
      min="0" 
      max="100" 
      value={value} 
      onChange={(e) => onChange(parseInt(e.target.value))}
      className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-orange-500 hover:accent-orange-400"
    />
  </div>
);

const WorkforceInput = ({ workforce, setWorkforce, onNext, onBack }) => {
  const total = workforce.roadWarrior + workforce.knowledgeArchitect + workforce.creative;
  const remaining = 100 - total;
  const isValid = total === 100;

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6 animate-in fade-in duration-500">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Map Your Workforce</h2>
          <p className="text-gray-400">Adjust the sliders to match your role distribution. Total must equal 100%.</p>
        </div>

        <div className="grid gap-6 mb-10">
          <InputSlider 
            label="The Road Warrior" 
            description="Sales, Execs, Consultants. Needs battery life, connectivity, and portability."
            icon={Briefcase}
            value={workforce.roadWarrior}
            onChange={(val) => setWorkforce({...workforce, roadWarrior: val})}
            colorClass="bg-blue-500"
          />
          <InputSlider 
            label="The Knowledge Architect" 
            description="Developers, Analysts, Engineers. Needs compilation speed, multitasking, VM support."
            icon={Code2}
            value={workforce.knowledgeArchitect}
            onChange={(val) => setWorkforce({...workforce, knowledgeArchitect: val})}
            colorClass="bg-green-500"
          />
          <InputSlider 
            label="The Content Creator" 
            description="Marketing, Design, Video. Needs GPU acceleration and NPU for AI tools."
            icon={PenTool}
            value={workforce.creative}
            onChange={(val) => setWorkforce({...workforce, creative: val})}
            colorClass="bg-purple-500"
          />
        </div>

        <div className={`flex flex-col md:flex-row items-center justify-between p-6 rounded-lg border transition-colors ${isValid ? 'bg-green-900/20 border-green-900/50' : 'bg-neutral-900 border-neutral-800'}`}>
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
             <div className="flex flex-col">
                <span className="text-sm text-gray-400 uppercase tracking-wide">Allocation Status</span>
                <div className={`text-2xl font-mono font-bold ${isValid ? 'text-green-400' : 'text-orange-400'}`}>
                    {total}% / 100%
                </div>
             </div>
             {!isValid && (
                <div className="px-3 py-1 bg-neutral-800 rounded text-xs text-gray-400">
                    {remaining > 0 ? `${remaining}% Unallocated` : `${Math.abs(remaining)}% Over Allocated`}
                </div>
             )}
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={onBack} className="text-gray-500 hover:text-white px-4">Back</button>
            <button 
                onClick={onNext}
                disabled={!isValid}
                className={`px-8 py-4 rounded font-bold transition-all flex items-center ${isValid ? 'bg-white text-black hover:bg-gray-200 shadow-lg' : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'}`}
            >
                Run Efficiency Simulation
                <ArrowRight className={`ml-2 w-5 h-5 ${isValid ? 'opacity-100' : 'opacity-0'}`} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const SimBar = ({ label, value, color, subLabel }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1 text-xs font-medium uppercase tracking-wider text-gray-400">
      <span>{label}</span>
      <span>{subLabel}</span>
    </div>
    <div className="w-full bg-neutral-800 rounded-full h-2.5 overflow-hidden">
      <div 
        className={`h-2.5 rounded-full transition-all duration-500 ease-linear ${color}`} 
        style={{ width: `${value}%` }}
      ></div>
    </div>
  </div>
);

const Simulator = ({ onNext, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [aiMode, setAiMode] = useState(false);
  const [legacyProcessor, setLegacyProcessor] = useState("Intel Core i7-1365U vPro"); // New State
  
  // Simulation State
  const [simTime, setSimTime] = useState(9 * 60);
  const [legacyBat, setLegacyBat] = useState(100);
  const [amdBat, setAmdBat] = useState(100);
  
  // Instantaneous Load State
  const [legacyCpu, setLegacyCpu] = useState(15);
  const [amdCpu, setAmdCpu] = useState(15);
  const [amdNpu, setAmdNpu] = useState(0);

  useEffect(() => {
    let interval;
    if (isPlaying) {
        // Set Loads based on mode
        if (aiMode) {
            setLegacyCpu(88); // High load without NPU
            setAmdCpu(22);    // Low load with NPU
            setAmdNpu(75);    // NPU doing the work
        } else {
            setLegacyCpu(35); // Moderate load (standard productivity)
            setAmdCpu(30);    // Slight efficiency win even without AI
            setAmdNpu(0);
        }

        interval = setInterval(() => {
            // Advance Time
            setSimTime(prev => {
                if (prev >= 17 * 60) { // Stop at 5:00 PM
                    setIsPlaying(false);
                    return prev;
                }
                return prev + 5; // 5 mins per tick
            });

            // Drain Battery
            const legacyDrain = aiMode ? 2.5 : 0.8; 
            const amdDrain = aiMode ? 0.6 : 0.5; 

            setLegacyBat(prev => Math.max(0, prev - legacyDrain));
            setAmdBat(prev => Math.max(0, prev - amdDrain));

        }, 200); 
    } else {
        setLegacyCpu(10);
        setAmdCpu(5);
        setAmdNpu(0);
    }
    return () => clearInterval(interval);
  }, [isPlaying, aiMode]);

  const formatTime = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h > 12 ? h - 12 : h;
    return `${displayH}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  const resetSim = () => {
      setIsPlaying(false);
      setSimTime(9 * 60);
      setLegacyBat(100);
      setAmdBat(100);
  };

  return (
    <section className="min-h-screen bg-neutral-950 text-white py-20 px-6 flex flex-col items-center animate-in fade-in duration-500">
      <div className="max-w-6xl w-full">
        
        {/* Header Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 bg-neutral-900/50 p-6 rounded-2xl border border-neutral-800">
          <div>
            <h2 className="text-2xl font-bold mb-2">Workday Simulator</h2>
            <p className="text-gray-400 text-sm max-w-xl mb-4">
              Simulate a heavy collaboration workload (Microsoft Teams + Live Effects). 
              Enable <strong>Ryzen AI</strong> to see the NPU difference.
            </p>
            <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-2xl font-mono font-bold text-white">
                    <Clock className="w-6 h-6 text-orange-500" />
                    <span>{formatTime(simTime)}</span>
                </div>
                <div className="h-8 w-px bg-gray-700"></div>
                <button 
                    onClick={() => setAiMode(!aiMode)}
                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${aiMode ? 'bg-orange-500/20 border-orange-500 text-orange-500' : 'bg-neutral-800 border-transparent text-gray-400 hover:border-gray-600'}`}
                >
                    {aiMode ? 'AI Workload: ENABLED' : 'AI Workload: DISABLED'}
                </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 mt-6 md:mt-0">
             <button 
                onClick={resetSim}
                className="p-3 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white transition-colors"
                title="Reset"
             >
                <RotateCcw className="w-5 h-5" />
             </button>
             <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-8 py-3 rounded-full font-bold flex items-center space-x-2 transition-all ${isPlaying ? 'bg-neutral-800 text-white hover:bg-neutral-700' : 'bg-white text-black hover:bg-gray-200'}`}
             >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isPlaying ? 'Pause Sim' : 'Start Sim'}</span>
             </button>
          </div>
        </div>

        {/* Main Visualization Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Legacy System */}
          <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gray-700"></div>
            <div className="flex justify-between items-start mb-6">
              <div>
                  <h3 className="text-xl font-semibold text-gray-300">Legacy Fleet</h3>
                  <select 
                      value={legacyProcessor}
                      onChange={(e) => setLegacyProcessor(e.target.value)}
                      className="mt-2 bg-neutral-800 text-gray-400 text-xs rounded border border-neutral-700 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 cursor-pointer py-1 px-2 outline-none appearance-none hover:bg-neutral-700 transition-colors"
                  >
                      <option value="Intel Core i7-1365U vPro">Intel Core i7-1365U vPro</option>
                      <option value="Intel Core i5-1345U vPro">Intel Core i5-1345U vPro</option>
                      <option value="Intel Core i7-1265U vPro">Intel Core i7-1265U vPro</option>
                      <option value="Intel Core Ultra 7 165U">Intel Core Ultra 7 165U</option>
                  </select>
              </div>
              <Laptop className="w-6 h-6 text-gray-500" />
            </div>

            {/* Simulated Screen Content */}
            <div className="mb-6 relative bg-black aspect-video rounded-lg border border-gray-800 flex items-center justify-center overflow-hidden opacity-50 grayscale">
                <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="w-16 h-16 text-gray-600" />
                </div>
                {aiMode && isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
                        <div className="text-center text-red-500 animate-pulse">
                            <Cpu className="w-8 h-8 mx-auto mb-2" />
                            <span className="text-xs font-bold uppercase">High CPU Usage</span>
                        </div>
                    </div>
                )}
                <div className="absolute bottom-2 left-2 flex space-x-2">
                    <div className="p-1 bg-gray-800 rounded"><Mic className="w-3 h-3 text-gray-500"/></div>
                    <div className="p-1 bg-gray-800 rounded"><Video className="w-3 h-3 text-gray-500"/></div>
                </div>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                  <div className="w-12">
                      <Battery className={`w-8 h-8 ${legacyBat < 20 ? 'text-red-500' : 'text-gray-400'}`} />
                  </div>
                  <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Battery Level</span>
                          <span className={`${legacyBat < 20 ? 'text-red-500' : 'text-white'} font-mono`}>{Math.round(legacyBat)}%</span>
                      </div>
                      <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                          <div className="bg-gray-500 h-2 transition-all duration-500" style={{ width: `${legacyBat}%` }}></div>
                      </div>
                  </div>
              </div>

              <div className="space-y-4">
                <SimBar label="CPU Load" value={legacyCpu} color={legacyCpu > 80 ? "bg-red-500" : "bg-blue-500"} subLabel={`${legacyCpu}%`} />
                <SimBar label="NPU Load" value={0} color="bg-gray-700" subLabel="Not Installed" />
              </div>
            </div>
          </div>

          {/* AMD System */}
          <div className="bg-neutral-900 rounded-xl p-8 border border-orange-500/30 relative overflow-hidden shadow-[0_0_50px_rgba(234,88,12,0.05)]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-red-600"></div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-white">AMD Ryzen™ AI PRO</h3>
              <div className="px-2 py-1 bg-orange-500/20 border border-orange-500/50 rounded text-xs text-orange-400 font-bold uppercase tracking-wider">
                AI Optimized
              </div>
            </div>

            {/* Simulated Screen Content */}
            <div className="mb-6 relative bg-black aspect-video rounded-lg border border-gray-800 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="w-16 h-16 text-white" />
                </div>
                 {aiMode && (
                    <div className="absolute top-2 right-2 px-2 py-1 bg-orange-600 text-white text-[10px] font-bold rounded uppercase tracking-wider animate-pulse">
                        NPU Active
                    </div>
                )}
                <div className="absolute bottom-2 left-2 flex space-x-2">
                    <div className="p-1 bg-gray-800 rounded"><Mic className="w-3 h-3 text-white"/></div>
                    <div className="p-1 bg-gray-800 rounded"><Video className="w-3 h-3 text-white"/></div>
                    <div className="p-1 bg-gray-800 rounded"><Wifi className="w-3 h-3 text-green-400"/></div>
                </div>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                  <div className="w-12">
                      <Battery className="w-8 h-8 text-emerald-500" />
                  </div>
                  <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Battery Level</span>
                          <span className="text-emerald-500 font-mono font-bold">{Math.round(amdBat)}%</span>
                      </div>
                      <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-2 transition-all duration-500" style={{ width: `${amdBat}%` }}></div>
                      </div>
                  </div>
              </div>

              <div className="space-y-4">
                <SimBar label="CPU Load" value={amdCpu} color="bg-blue-500" subLabel={`${amdCpu}% (Optimized)`} />
                <SimBar label="NPU Load" value={amdNpu} color="bg-orange-500" subLabel={`${amdNpu}% (Active)`} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-between items-center">
            <button onClick={onBack} className="text-gray-500 hover:text-white px-4">Back</button>
            <button 
            onClick={onNext}
            className="px-8 py-4 bg-white text-black font-bold rounded hover:bg-gray-200 transition-colors flex items-center group"
          >
            Generate Strategic Plan
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

const ResultCard = ({ title, processor, desc, icon: Icon, count, isHighPriority }) => (
  <div className={`p-6 rounded-lg border transition-all ${isHighPriority ? 'bg-orange-900/10 border-orange-500' : 'bg-neutral-900 border-neutral-800'}`}>
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-lg text-white ${isHighPriority ? 'bg-orange-500' : 'bg-white/10'}`}>
            <Icon className="w-5 h-5" />
        </div>
        <span className="font-bold text-white">{title}</span>
      </div>
      <span className="text-sm bg-neutral-800 px-2 py-1 rounded text-gray-400">{count} units</span>
    </div>
    <div className="mb-4">
        <span className="text-xs text-orange-400 font-bold uppercase tracking-wider">Recommended</span>
        <h4 className="text-xl font-bold text-white mt-1">{processor}</h4>
    </div>
    <p className="text-sm text-gray-400 mb-4">{desc}</p>
    <div className="flex space-x-2">
        <span className="flex items-center space-x-1 text-xs border border-gray-700 rounded px-2 py-1 text-gray-500">
            <ShieldCheck className="w-3 h-3" />
            <span>Memory Guard</span>
        </span>
        <span className="flex items-center space-x-1 text-xs border border-gray-700 rounded px-2 py-1 text-gray-500">
            <ShieldCheck className="w-3 h-3" />
            <span>Pluton</span>
        </span>
    </div>
  </div>
);

const KpiStat = ({ label, value, sub }) => (
  <div className="text-center p-4">
    <div className="text-3xl md:text-4xl font-bold text-white mb-1">{value}</div>
    <div className="text-sm font-semibold text-orange-400 uppercase tracking-wider mb-1">{label}</div>
    <div className="text-xs text-gray-500">{sub}</div>
  </div>
);

const Results = ({ workforce, companyData, onBack }) => {
  const [toastMsg, setToastMsg] = useState(null);
  const [contactForm, setContactForm] = useState({ email: '' });
  
  // --- AI Feature States ---
  const [aiSummary, setAiSummary] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Actual Fleet Counts
  const roadWarriorCount = Math.round(companyData.fleetSize * (workforce.roadWarrior / 100));
  const devCount = Math.round(companyData.fleetSize * (workforce.knowledgeArchitect / 100));
  const creativeCount = Math.round(companyData.fleetSize * (workforce.creative / 100));

  // Value Calculations
  const roadWarriorSavings = roadWarriorCount * 250; 
  const devSavings = devCount * 800; 
  const creativeSavings = creativeCount * 500; 
  const totalSavings = (roadWarriorSavings + devSavings + creativeSavings).toLocaleString();

  const hasSecurityConcern = companyData.painPoints.includes('security');
  const hasBatteryConcern = companyData.painPoints.includes('battery');

  const handleAction = (action) => {
      setToastMsg(action);
      setTimeout(() => setToastMsg(null), 3000);
  };

  const handleContactSubmit = (e) => {
      e.preventDefault();
      handleAction(`Request sent! We will contact ${contactForm.email} shortly.`);
      setContactForm({ email: '' });
  };

  // --- Gemini API Integration ---
  const generateExecutiveSummary = async () => {
    setIsGenerating(true);
    
    const prompt = `
      Role: Senior IT Strategy Consultant for AMD.
      Task: Write a high-impact, concise Executive Summary (max 200 words) for a fleet modernization proposal.
      
      Client:
      - Company: ${companyData.name || "The Client"}
      - Industry: ${companyData.industry}
      - Fleet Size: ${companyData.fleetSize}
      - Key Pain Points: ${companyData.painPoints.join(', ')}
      
      Solution:
      - Transition to AMD Ryzen AI PRO.
      - Projected Annual Savings: $${totalSavings}
      
      Requirements:
      1. Focus on how AMD Ryzen AI solves their specific pain points (e.g. if Security is a pain point, mention Memory Guard; if Battery, mention NPU efficiency).
      2. Use professional, persuasive business language.
      3. Do not use markdown symbols like ** or ##. Just plain paragraphs.
      4. Mention "future-proofing for Copilot+"
    `;

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        }
      );
      const data = await response.json();
      const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (generatedText) {
        setAiSummary(generatedText);
        handleAction("AI Summary Generated Successfully");
      } else {
        handleAction("Error generating summary. Please try again.");
      }
    } catch (error) {
      console.error("Generation failed", error);
      handleAction("Connection error. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6 animate-in fade-in duration-500">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">The {companyData.name || "Organization"} AI Fleet Strategy</h2>
          <p className="text-xl text-gray-400">Optimized for {companyData.industry}, addressing {companyData.painPoints.length > 0 ? 'your specific challenges' : 'efficiency and security'}.</p>
        </div>

        {/* High Level Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800">
            <KpiStat label="Proj. Savings" value={`$${totalSavings}`} sub="Productivity Gain / Yr" />
            <KpiStat label="Devices" value={companyData.fleetSize} sub="Total Fleet Optimized" />
            <KpiStat label="CO2 Reduction" value="-12%" sub="Energy efficiency gain" />
            <KpiStat label="Security" value="Max" sub="AMD Memory Guard Included" />
        </div>

        {/* Fleet Mix */}
        <h3 className="text-2xl font-bold mb-6 border-l-4 border-orange-500 pl-4">Device Rollout Plan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <ResultCard 
            title="Road Warriors" 
            count={roadWarriorCount}
            icon={Briefcase}
            processor="Ryzen™ 7 PRO 8840U"
            desc="Prioritizing battery life. Dedicated NPU for on-the-go collaboration."
            isHighPriority={hasBatteryConcern}
          />
          <ResultCard 
            title="Knowledge Architects" 
            count={devCount}
            icon={Code2}
            processor="Ryzen™ 9 PRO 8945HS"
            desc="Raw compute for compilation & VMs. Secure local AI for coding assistants."
          />
          <ResultCard 
            title="Creatives" 
            count={creativeCount}
            icon={PenTool}
            processor="Ryzen™ AI 300 Series"
            desc="Max NPU TOPS for Adobe Suite acceleration and local generative AI."
          />
        </div>

        {/* CIO Brief Preview - ENHANCED WITH AI */}
        <div className="bg-white text-black rounded-xl overflow-hidden shadow-2xl max-w-5xl mx-auto mb-24 relative">
            {/* AI Generation Overlay or Header Action */}
            <div className="absolute top-4 right-16 z-10">
                 <button 
                    onClick={generateExecutiveSummary}
                    disabled={isGenerating}
                    className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:scale-105 transition-transform disabled:opacity-70 disabled:cursor-not-allowed"
                 >
                    {isGenerating ? <Loader2 className="w-4 h-4 animate-spin"/> : <Sparkles className="w-4 h-4" />}
                    <span>{isGenerating ? 'Generating...' : 'Generate AI Summary'}</span>
                 </button>
            </div>

            <div className="p-12">
                <div className="flex justify-between items-start mb-8 border-b-2 border-black pb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-black mb-2">Executive Strategic Brief</h1>
                        <p className="text-xl text-gray-600">AI Fleet Modernization Proposal for <span className="font-semibold text-black">{companyData.name}</span></p>
                        <p className="text-sm text-gray-500 mt-1">Generated on {new Date().toLocaleDateString()}</p>
                    </div>
                    <div className="text-right mt-12 lg:mt-0">
                        <div className="w-16 h-16 bg-black flex items-center justify-center rounded mb-2 ml-auto">
                           <svg viewBox="0 0 24 24" fill="white" className="w-10 h-10"><path d="M2 12l10-10 10 10-10 10z" /></svg>
                        </div>
                        <span className="font-bold tracking-widest uppercase">AMD Commercial</span>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left Column: Text Content */}
                    <div className="lg:col-span-2 space-y-8 text-gray-800">
                        <div className="space-y-4">
                            <h3 className="text-lg font-bold uppercase tracking-wide border-l-4 border-orange-500 pl-3">01. Executive Summary</h3>
                            
                            {/* AI Generated Content Area */}
                            <div className={`leading-relaxed text-gray-600 transition-all duration-500 ${isGenerating ? 'opacity-50 blur-sm' : 'opacity-100'}`}>
                                {aiSummary ? (
                                    <div className="whitespace-pre-wrap border-l-2 border-purple-200 pl-4">
                                        {aiSummary}
                                    </div>
                                ) : (
                                    <p>
                                        {companyData.name} is currently facing operational friction due to legacy endpoints, specifically impacting {hasBatteryConcern ? 'mobile workforce endurance' : 'general efficiency'} and {hasSecurityConcern ? 'compliance posture' : 'fleet manageability'}. 
                                        This proposal outlines a strategic migration of the {companyData.fleetSize}-unit fleet to <strong>AMD Ryzen™ AI PRO</strong> platforms. This transition is projected to unlock <strong>${totalSavings}</strong> in annual productivity value while future-proofing the organization for the Copilot+ era.
                                    </p>
                                )}
                            </div>
                        </div>

                         <div className="space-y-4">
                            <h3 className="text-lg font-bold uppercase tracking-wide border-l-4 border-orange-500 pl-3">02. Strategic Analysis</h3>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start">
                                    <span className="font-bold mr-2 text-black">• Operational Efficiency:</span> 
                                    Offloading collaboration tasks (Teams/Zoom) to the dedicated NPU reduces CPU load by ~60%, extending battery life for the {roadWarriorCount} 'Road Warrior' personas.
                                </li>
                                <li className="flex items-start">
                                    <span className="font-bold mr-2 text-black">• Developer Velocity:</span> 
                                    Ryzen 9 PRO endpoints provide necessary multi-thread performance to reduce compile times for {devCount} engineers, directly impacting time-to-market.
                                </li>
                                <li className="flex items-start">
                                    <span className="font-bold mr-2 text-black">• Security Hardening:</span> 
                                    Implementation of <span className="italic">AMD Memory Guard</span> provides full memory encryption, mitigating risks associated with physical device theft.
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Stats & Recap */}
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit">
                        <h4 className="font-bold text-gray-400 text-xs uppercase tracking-wider mb-6">Projected Impact</h4>
                        
                        <div className="mb-6">
                            <span className="block text-4xl font-bold text-green-600 mb-1">${totalSavings}</span>
                            <span className="text-sm text-gray-600 font-medium">Annual Efficiency Gain</span>
                        </div>

                        <div className="mb-6">
                             <span className="block text-4xl font-bold text-black mb-1">18 Mo</span>
                             <span className="text-sm text-gray-600 font-medium">Extended Device Lifecycle</span>
                        </div>

                        <div className="mb-8">
                             <span className="block text-4xl font-bold text-black mb-1">100%</span>
                             <span className="text-sm text-gray-600 font-medium">Copilot+ Readiness</span>
                        </div>

                        <div className="border-t border-gray-200 pt-6">
                            <p className="text-xs text-gray-400 mb-2">Recommended Next Step:</p>
                            <p className="font-bold text-sm">Initiate 30-day Pilot Program with 50 units (Mixed Persona).</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-gray-900 text-white p-6 flex justify-between items-center border-t border-gray-200">
                 <div className="text-sm text-gray-400">AMD Confidential | For Internal Use Only</div>
                 <button 
                    onClick={() => handleAction("Download Started: Executive_Brief.pdf")}
                    className="flex items-center space-x-2 bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200 transition-all"
                 >
                    <Download className="w-4 h-4" />
                    <span>Export PDF</span>
                 </button>
            </div>
        </div>

        {/* Contact Section - NEW */}
        <div className="max-w-3xl mx-auto text-center bg-neutral-900/30 border border-neutral-800 rounded-2xl p-12 mb-24">
            <h2 className="text-3xl font-bold mb-4">Ready to validate these numbers?</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                Connect with an AMD Commercial Specialist to refine this model with real telemetry data and discuss pilot hardware availability.
            </p>
            
            <form onSubmit={handleContactSubmit} className="max-w-md mx-auto space-y-4">
                <div className="text-left">
                    <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1 block">Work Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                        <input 
                            type="email" 
                            required
                            value={contactForm.email}
                            onChange={e => setContactForm({...contactForm, email: e.target.value})}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded p-3 pl-10 text-white focus:border-orange-500 focus:outline-none transition-colors"
                            placeholder="name@company.com"
                        />
                    </div>
                </div>
                <button 
                    type="submit"
                    className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded transition-colors flex items-center justify-center shadow-lg shadow-orange-900/20"
                >
                    Request Consultation
                    <ArrowRight className="ml-2 w-4 h-4" />
                </button>
                <p className="text-xs text-gray-600 mt-4">
                    By submitting, you agree to be contacted by AMD Sales.
                </p>
            </form>
        </div>

        <div className="mt-12 text-center">
            <button onClick={onBack} className="text-gray-500 hover:text-white">Back to Simulation</button>
        </div>
        
        {toastMsg && <Toast message={toastMsg} onClose={() => setToastMsg(null)} />}

      </div>
    </section>
  );
};

// --- Main App Component ---

export default function AMDWorkforceAdvisor() {
  const [step, setStep] = useState(0);
  
  // Detailed Data State
  const [companyData, setCompanyData] = useState({
      name: '',
      industry: 'Tech',
      fleetSize: 0,
      painPoints: []
  });

  const [workforce, setWorkforce] = useState({
    roadWarrior: 40,
    knowledgeArchitect: 30,
    creative: 30
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-orange-500 selection:text-white">
      <Header />
      
      <main>
        {step === 0 && <Hero onStart={() => setStep(1)} />}
        
        {/* Expanded Data Collection Flow */}
        {step === 1 && <CompanyInput data={companyData} setData={setCompanyData} onNext={() => setStep(2)} />}
        {step === 2 && <PainPointsInput data={companyData} setData={setCompanyData} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
        {step === 3 && <WorkforceInput workforce={workforce} setWorkforce={setWorkforce} onNext={() => setStep(4)} onBack={() => setStep(2)} />}
        
        {step === 4 && <Simulator onNext={() => setStep(5)} onBack={() => setStep(3)} />}
        {step === 5 && <Results workforce={workforce} companyData={companyData} onBack={() => setStep(4)} />}
      </main>
      
      {/* Dynamic Progress Bar */}
      {step > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-neutral-900 border-t border-neutral-800 py-4 px-6 z-50">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
                <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div 
                          key={i} 
                          className={`h-1.5 rounded-full w-12 transition-all duration-500 ${step >= i ? 'bg-orange-500' : 'bg-neutral-700'}`}
                        ></div>
                    ))}
                </div>
                <div className="flex items-center space-x-4">
                    <span className="text-xs text-gray-500 uppercase tracking-widest hidden md:block">
                        {step === 1 && 'Step 1: Profile'}
                        {step === 2 && 'Step 2: Challenges'}
                        {step === 3 && 'Step 3: Roles'}
                        {step === 4 && 'Step 4: Sim'}
                        {step === 5 && 'Step 5: Strategy'}
                    </span>
                    <button 
                        onClick={() => setStep(0)} 
                        className="text-xs text-gray-500 hover:text-white uppercase tracking-widest"
                    >
                        Restart
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}