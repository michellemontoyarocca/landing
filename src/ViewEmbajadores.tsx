import React, { useState, useMemo } from "react";
import {
  Users,
  Search,
  MapPin,
  GraduationCap,
  Globe,
  Star,
  X,
  Send,
  UserPlus,
  Linkedin,
  Map,
  Layers,
  ChevronDown,
  Filter,
  CheckCircle,
  Briefcase
} from "lucide-react";

// Mock Data
const MOCK_EMBAJADORES = [
  { id: 1, name: "Antonella Espinosa", career: "International Business", country: "Suecia", isHighlighted: false },
  { id: 2, name: "Hanna Houdali", career: "Comunicaciones", country: "Estados Unidos", isHighlighted: false },
  { id: 3, name: "Andrea Chichizola", career: "Comunicaciones", country: "Estados Unidos", isHighlighted: false },
  { id: 4, name: "Carlo Angeles", career: "Psicología", country: "Estados Unidos", isHighlighted: false },
  { id: 5, name: "Verónica Barreda", career: "Arte y Diseño Empresarial", country: "Estados Unidos", isHighlighted: false },
  { id: 6, name: "Alan Ferrandiz", career: "Ingeniería Empresarial y de Sistemas", country: "Estados Unidos", isHighlighted: false },
  { id: 7, name: "Diego Chullen", career: "Administración", country: "España", isHighlighted: false },
  { id: 8, name: "Dante Ramirez", career: "Economía y Negocios Internacionales", country: "Francia", isHighlighted: false },
  { id: 9, name: "Andrea Zevallos", career: "Relaciones Internacionales", country: "Austria", isHighlighted: false },
  { id: 10, name: "Gabriela García", career: "Ingeniería Industrial y Comercial", country: "Colombia", isHighlighted: false },
  { id: 11, name: "Gianella Duarte", career: "Ingeniería Industrial y Comercial", country: "España", isHighlighted: false },
  { id: 12, name: "Kristell Loret de Mola", career: "Administración", country: "Alemania", isHighlighted: false },
  { id: 13, name: "Rodrigo Martinez", career: "Administración Hotelera", country: "Estados Unidos", isHighlighted: true },
  { id: 14, name: "Roberto Toro", career: "Ingeniería Industrial y Comercial", country: "Italia", isHighlighted: false },
  { id: 15, name: "Diana Sinforoso", career: "Ingeniería Agroindustrial", country: "Reino Unido", isHighlighted: false },
];

export function ViewEmbajadores() {
  const [searchTerm, setSearchTerm] = useState("");
  const [careerFilter, setCareerFilter] = useState("Todas");
  const [countryFilter, setCountryFilter] = useState("Todos");
  const [regionFilter, setRegionFilter] = useState("Todas");
  const [postgradoFilter, setPostgradoFilter] = useState("Todos");

  const [activeTab, setActiveTab] = useState<"lista" | "mapa">("lista");
  const [mapType, setMapType] = useState<"mapa" | "satelite">("mapa");

  const [selectedEmbajador, setSelectedEmbajador] = useState<any>(null);
  const [activePin, setActivePin] = useState<number | null>(null);

  // Modals
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  
  // Toasts
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const filteredEmbajadores = useMemo(() => {
    return MOCK_EMBAJADORES.filter(emp => {
      const matchSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCareer = careerFilter === "Todas" || emp.career === careerFilter;
      const matchCountry = countryFilter === "Todos" || emp.country === countryFilter;
      return matchSearch && matchCareer && matchCountry;
    });
  }, [searchTerm, careerFilter, countryFilter]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setCareerFilter("Todas");
    setCountryFilter("Todos");
    setRegionFilter("Todas");
    setPostgradoFilter("Todos");
  };

  const openProfile = (embajador: any) => {
    setSelectedEmbajador(embajador);
    setShowProfileModal(true);
    setActivePin(embajador.id);
  };

  // Mock Map Pins locations just for visual distribution
  const getSimulatedPinPosition = (index: number) => {
    // Just distributing them seemingly random but consistent based on index
    const positions = [
       { top: "30%", left: "20%" }, // NA
       { top: "40%", left: "25%" }, // NA
       { top: "35%", left: "22%" }, // NA
       { top: "45%", left: "28%" }, // NA
       { top: "38%", left: "24%" }, // NA
       { top: "42%", left: "26%" }, // NA
       { top: "35%", left: "48%" }, // EU
       { top: "38%", left: "50%" }, // EU
       { top: "36%", left: "52%" }, // EU
       { top: "55%", left: "30%" }, // SA
       { top: "37%", left: "49%" }, // EU
       { top: "34%", left: "51%" }, // EU
       { top: "41%", left: "23%" }, // NA
       { top: "40%", left: "53%" }, // EU
       { top: "32%", left: "47%" }, // EU
    ];
    return positions[index % positions.length];
  };

  return (
    <div className="w-full max-w-7xl mx-auto pb-10 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 z-50 animate-in slide-in-from-bottom-5">
           <CheckCircle className="w-5 h-5 hidden md:block" />
           <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* 1. Encabezado principal & Botón */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 lg:p-8 mb-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3"></div>
         <div className="relative z-10 max-w-4xl">
            <h1 className="text-2xl lg:text-3xl font-bold text-[#11216a] mb-4">Embajadores</h1>
            <p className="text-sm text-gray-700 leading-relaxed mb-6">
              Nuestros Embajadores USIL son egresados destacados de la Corporación Educativa USIL, presentes en 5 continentes alrededor del mundo. Su misión principal es ser aliados estratégicos que actúan como el puente entre su alma mater y la comunidad de egresados en sus respectivos países. Además, contribuyen activamente a promover la empleabilidad global, utilizando su amplia y reconocida trayectoria profesional para representar a USIL de la mejor manera, fortaleciendo así la red internacional de egresados y ampliando las oportunidades de desarrollo profesional a nivel global.
            </p>
            <button 
              onClick={() => setShowApplyModal(true)}
              className="bg-[#11216a] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-colors flex items-center gap-2 shadow-sm"
            >
              <UserPlus className="w-4 h-4" /> Quiero ser embajador
            </button>
         </div>
      </div>

      {/* 12. Indicadores superiores */}
      <div className="flex flex-wrap gap-4 mb-6">
         <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2">
            <Users className="w-4 h-4 text-[#00A3E0]" />
            <span className="text-sm font-bold text-gray-800">31</span>
            <span className="text-xs text-gray-500 font-medium">embajadores</span>
         </div>
         <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#00A3E0]" />
            <span className="text-sm font-bold text-gray-800">5</span>
            <span className="text-xs text-gray-500 font-medium">continentes</span>
         </div>
         <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#00A3E0]" />
            <span className="text-sm font-bold text-gray-800">20+</span>
            <span className="text-xs text-gray-500 font-medium">países</span>
         </div>
         <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2 hidden sm:flex">
            <Layers className="w-4 h-4 text-[#00A3E0]" />
            <span className="text-sm font-bold text-gray-800">1</span>
            <span className="text-xs text-gray-500 font-medium">red global USIL</span>
         </div>
      </div>

      {/* 4. Filtros de búsqueda */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
         <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1 min-w-[200px]">
               <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
               <input 
                 type="text" 
                 placeholder="Nombre, apellidos..." 
                 className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-md outline-none focus:border-[#11216a] bg-gray-50 focus:bg-white transition-colors"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
            <div className="flex flex-wrap lg:flex-nowrap gap-3 flex-[2]">
               <select 
                 className="flex-1 min-w-[140px] px-3 py-2 text-sm border border-gray-200 rounded-md outline-none focus:border-[#11216a] text-gray-700 bg-white"
                 value={careerFilter}
                 onChange={(e) => setCareerFilter(e.target.value)}
               >
                 <option value="Todas">Carrera: Todas</option>
                 <option value="International Business">International Business</option>
                 <option value="Comunicaciones">Comunicaciones</option>
                 <option value="Psicología">Psicología</option>
                 <option value="Administración">Administración</option>
                 <option value="Administración Hotelera">Administración Hotelera</option>
                 <option value="Ingeniería Empresarial y de Sistemas">Ingeniería Empresarial y de Sistemas</option>
                 <option value="Ingeniería Industrial y Comercial">Ingeniería Industrial y Comercial</option>
                 <option value="Relaciones Internacionales">Relaciones Internacionales</option>
                 <option value="Economía y Negocios Internacionales">Economía y Negocios Internacionales</option>
                 <option value="Arte y Diseño Empresarial">Arte y Diseño Empresarial</option>
               </select>
               
               <select 
                 className="flex-1 min-w-[140px] px-3 py-2 text-sm border border-gray-200 rounded-md outline-none focus:border-[#11216a] text-gray-700 bg-white"
                 value={countryFilter}
                 onChange={(e) => setCountryFilter(e.target.value)}
               >
                 <option value="Todos">País: Todos</option>
                 <option value="Estados Unidos">Estados Unidos</option>
                 <option value="Suecia">Suecia</option>
                 <option value="España">España</option>
                 <option value="Francia">Francia</option>
                 <option value="Alemania">Alemania</option>
                 <option value="Austria">Austria</option>
                 <option value="Colombia">Colombia</option>
                 <option value="Italia">Italia</option>
                 <option value="Reino Unido">Reino Unido</option>
               </select>

               {/* Optional filters for visual fidelity */}
               <select className="flex-1 min-w-[140px] px-3 py-2 text-sm border border-gray-200 rounded-md outline-none focus:border-[#11216a] text-gray-700 bg-white hidden xl:block">
                 <option>Posgrado: Todos</option>
               </select>
               <select className="flex-1 min-w-[140px] px-3 py-2 text-sm border border-gray-200 rounded-md outline-none focus:border-[#11216a] text-gray-700 bg-white hidden xl:block">
                 <option>Región: Todas</option>
               </select>
            </div>
            
            <div className="flex gap-2 shrink-0">
               <button className="bg-[#11216a] text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors flex items-center gap-2">
                 <Search className="w-4 h-4" /> Filtrar
               </button>
               <button onClick={handleClearFilters} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2">
                 Limpiar
               </button>
            </div>
         </div>
      </div>

      {/* 5. Conteo de resultados */}
      <div className="flex justify-between items-center mb-4">
         <p className="text-sm font-medium text-gray-600">
            <span className="font-bold text-[#11216a]">{filteredEmbajadores.length}</span> embajadores encontrados
         </p>
         
         {/* Toggle Móvil Lista/Mapa */}
         <div className="flex lg:hidden bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('lista')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold ${activeTab === 'lista' ? 'bg-white text-[#11216a] shadow-sm' : 'text-gray-600'}`}
            >
              Lista
            </button>
            <button 
              onClick={() => setActiveTab('mapa')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold ${activeTab === 'mapa' ? 'bg-white text-[#11216a] shadow-sm' : 'text-gray-600'}`}
            >
              Mapa
            </button>
         </div>
      </div>

      {/* 6. Layout Principal */}
      <div className="flex flex-col lg:flex-row gap-6 h-[800px] lg:h-[650px]">
         
         {/* Columna Izquierda: Lista (30%) */}
         <div className={`w-full lg:w-[32%] xl:w-[28%] h-full flex flex-col ${activeTab === 'mapa' ? 'hidden lg:flex' : 'flex'}`}>
            {/* 13. Panel de propósito */}
            <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 mb-4 shrink-0">
               <h3 className="font-bold text-[#11216a] text-sm mb-1.5">Red global de egresados</h3>
               <p className="text-xs text-gray-600 mb-3">Conecta con embajadores que representan a USIL en el mundo y fortalecen las oportunidades profesionales.</p>
               <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 bg-blue-100 text-[#11216a] text-[10px] font-bold rounded-full">Mentoría</span>
                  <span className="px-2 py-0.5 bg-cyan-100 text-cyan-800 text-[10px] font-bold rounded-full">Networking global</span>
               </div>
            </div>

            {/* Lista Scrollable */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-3 stylish-scrollbar">
               
               {filteredEmbajadores.length === 0 ? (
                 <div className="bg-white rounded-xl border border-gray-200 p-8 text-center flex flex-col items-center justify-center h-full">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                       <Filter className="w-5 h-5 text-gray-400" />
                    </div>
                    <h4 className="font-bold text-gray-800 mb-1">No encontramos embajadores</h4>
                    <p className="text-xs text-gray-500 mb-4">Prueba ajustando los filtros o ampliando la búsqueda.</p>
                    <button onClick={handleClearFilters} className="text-[#11216a] text-sm font-semibold hover:underline">Limpiar filtros</button>
                 </div>
               ) : (
                 filteredEmbajadores.map((embajador) => (
                    <div 
                      key={embajador.id} 
                      className={`bg-white rounded-xl border p-4 transition-all hover:shadow-md cursor-pointer ${activePin === embajador.id ? 'border-[#11216a] ring-1 ring-[#11216a] shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
                      onMouseEnter={() => setActivePin(embajador.id)}
                      onMouseLeave={() => setActivePin(null)}
                      onClick={() => openProfile(embajador)}
                    >
                       <div className="flex gap-3 relative">
                          {/* Badge Destacado */}
                          {embajador.isHighlighted && (
                             <div className="absolute -top-6 -right-6 lg:-right-4 w-8 h-8 flex items-center justify-center">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-400" />
                             </div>
                          )}
                          
                          <div className="w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 font-bold text-gray-500">
                             {embajador.name.charAt(0)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                             <h4 className="font-bold text-gray-900 text-sm truncate pr-4">{embajador.name}</h4>
                             
                             <div className="mt-1.5 space-y-1">
                                <div className="flex items-start gap-1.5 text-xs text-gray-600">
                                   <GraduationCap className="w-3.5 h-3.5 mt-0.5 shrink-0 text-gray-400" />
                                   <span className="line-clamp-2 leading-tight">{embajador.career}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                                   <MapPin className="w-3.5 h-3.5 shrink-0 text-gray-400" />
                                   <span className="truncate">{embajador.country}</span>
                                </div>
                             </div>
                             
                             <div className="mt-3">
                                <button className="text-xs font-semibold text-[#11216a] hover:underline flex items-center gap-1">
                                   Ver perfil
                                </button>
                             </div>
                          </div>
                       </div>
                    </div>
                 ))
               )}
            </div>
         </div>

         {/* Columna Derecha: Mapa (70%) */}
         <div className={`w-full lg:w-[68%] xl:w-[72%] h-full ${activeTab === 'lista' ? 'hidden lg:block' : 'block'}`}>
            <div className="w-full h-full bg-[#E5E3DF] rounded-2xl border border-gray-200 relative overflow-hidden flex items-center justify-center">
               
               {/* 9. Visual de Mapa Simulado */}
               <div className="absolute inset-0 opacity-80" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #d4dbd6 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
               
               {/* Un SVG muy básico para dar forma de continente simulado */}
               <svg className="absolute inset-0 w-full h-full opacity-30 text-emerald-900" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
                  <path fill="currentColor" d="M150,150 Q300,100 400,200 T700,150 T850,250 T900,400 T750,550 T400,500 T100,400 Z" />
                  <path fill="currentColor" d="M450,250 Q550,200 600,300 T500,450 T400,350 Z" opacity="0.5" />
               </svg>

               {/* Pins (marcadores) */}
               {filteredEmbajadores.map((embajador, index) => {
                  const pos = getSimulatedPinPosition(index);
                  const isActive = activePin === embajador.id;
                  
                  return (
                     <div 
                        key={embajador.id} 
                        className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-10 ${isActive ? 'z-20' : ''}`}
                        style={{ top: pos.top, left: pos.left }}
                     >
                        <div 
                           className={`relative group cursor-pointer`}
                           onMouseEnter={() => setActivePin(embajador.id)}
                           onMouseLeave={() => setActivePin(null)}
                           onClick={() => openProfile(embajador)}
                        >
                           {/* Pin visual */}
                           <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shadow-lg transition-transform text-white font-bold text-xs
                              ${isActive || embajador.isHighlighted ? 'bg-[#11216a] border-white scale-110' : 'bg-white border-[#11216a] text-[#11216a]'}`}
                           >
                              {embajador.isHighlighted && !isActive ? <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" /> : embajador.name.charAt(0)}
                           </div>
                           <div className={`absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-t-transparent border-l-transparent border-r-transparent ${isActive || embajador.isHighlighted ? 'border-t-white' : 'border-t-[#11216a]'}`}></div>

                           {/* Tooltip */}
                           {isActive && (
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-white rounded-xl shadow-xl border border-gray-100 p-3 w-48 animate-in fade-in zoom-in-95 pointer-events-none">
                                 <h4 className="font-bold text-gray-900 text-sm truncate mb-0.5">{embajador.name}</h4>
                                 <p className="text-xs text-gray-500 truncate mb-1">📍 {embajador.country}</p>
                                 <p className="text-[10px] text-gray-600 line-clamp-1 mb-2">🎓 {embajador.career}</p>
                                 <div className="text-[10px] font-bold text-center text-[#11216a] bg-blue-50 py-1 rounded">Ver perfil</div>
                              </div>
                           )}
                        </div>
                     </div>
                  );
               })}

               {/* Controles de mapa simulados */}
               <div className="absolute top-4 left-4 flex bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                  <button 
                     onClick={() => setMapType('mapa')}
                     className={`px-3 py-1.5 text-xs font-bold transition-colors ${mapType === 'mapa' ? 'bg-gray-100 text-gray-900 scale-95 shadow-inner' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                     Mapa
                  </button>
                  <div className="w-px bg-gray-200"></div>
                  <button 
                     onClick={() => setMapType('satelite')}
                     className={`px-3 py-1.5 text-xs font-bold transition-colors ${mapType === 'satelite' ? 'bg-gray-100 text-gray-900 scale-95 shadow-inner' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                     Satélite
                  </button>
               </div>
               
               <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                  <button className="w-8 h-8 bg-white rounded-md shadow-md flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-bold">+</button>
                  <button className="w-8 h-8 bg-white rounded-md shadow-md flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-bold">-</button>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Modal "Quiero ser embajador" */}
      {showApplyModal && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-auto overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10 shrink-0">
                  <h3 className="font-bold text-[#11216a] text-lg lg:text-xl">Quiero ser embajador USIL</h3>
                  <button onClick={() => setShowApplyModal(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="p-6 overflow-y-auto stylish-scrollbar flex-1 space-y-6">
                  <p className="text-sm text-gray-600 font-medium">
                     Completa tus datos para que el equipo de Alumni evalúe tu postulación como embajador. Ser embajador te permitirá representar a USIL en tu país de residencia.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nombre completo</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Correo electrónico</label>
                        <input type="email" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">País de residencia actual</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Ciudad</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Carrera o programa de egreso</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Empresa actual</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Cargo actual</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">URL de LinkedIn (Opcional)</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" placeholder="https://linkedin.com/in/..." />
                     </div>
                     <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">¿Por qué quieres ser embajador USIL?</label>
                        <textarea className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] min-h-[80px] resize-none"></textarea>
                     </div>
                     <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-700 mb-2">Área en la que podrías apoyar (puedes marcar varias)</label>
                        <div className="flex flex-wrap gap-2">
                           {["Mentoría", "Networking", "Empleabilidad global", "Eventos", "Referidos", "Comunidad internacional"].map((area) => (
                              <label key={area} className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                                 <input type="checkbox" className="rounded text-[#11216a] outline-none" />
                                 <span className="text-xs font-medium text-gray-700">{area}</span>
                              </label>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
                  <button onClick={() => setShowApplyModal(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={() => { setShowApplyModal(false); showToast("Tu postulación ha sido enviada correctamente."); }} className="px-5 py-2 bg-[#11216a] text-white rounded-lg text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors">
                     Enviar postulación
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* 10. Modal "Ver perfil" */}
      {showProfileModal && selectedEmbajador && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="relative h-24 bg-[#11216a] flex justify-end p-4">
                  <button onClick={() => setShowProfileModal(false)} className="w-8 h-8 bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center rounded-full text-white transition-colors">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="px-6 pb-6 relative -mt-12">
                  <div className="flex items-end justify-between mb-4">
                     <div className="w-24 h-24 rounded-full bg-white p-1 shadow-md">
                        <div className="w-full h-full rounded-full bg-gray-100 border-2 border-gray-50 flex items-center justify-center text-2xl font-bold text-gray-400">
                           {selectedEmbajador.name.charAt(0)}
                        </div>
                     </div>
                     <div className="flex gap-2">
                        <button className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center text-[#11216a] hover:bg-gray-50 transition-colors shadow-sm">
                           <Linkedin className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => { setShowProfileModal(false); setShowContactModal(true); }}
                          className="bg-[#11216a] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-colors shadow-sm flex items-center gap-2"
                        >
                           <Send className="w-4 h-4 ml-0.5" /> Contactar
                        </button>
                     </div>
                  </div>

                  <div className="space-y-1 mb-6">
                     <div className="flex items-center gap-2">
                        <h2 className="text-2xl font-bold text-gray-900">{selectedEmbajador.name}</h2>
                        {selectedEmbajador.isHighlighted && <Star className="w-5 h-5 text-yellow-500 fill-yellow-400" title="Embajador Destacado" />}
                     </div>
                     <p className="text-sm font-semibold text-gray-600 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-gray-400" /> {selectedEmbajador.country}, {selectedEmbajador.country === 'Estados Unidos' ? 'Múltiples ciudades' : 'Capital'}</p>
                     <p className="text-sm text-gray-600 flex items-center gap-1.5"><GraduationCap className="w-4 h-4 text-gray-400" /> {selectedEmbajador.career}</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-3 mb-6">
                     <div className="flex items-start gap-3">
                        <Briefcase className="w-5 h-5 text-[#11216a] shrink-0 mt-0.5" />
                        <div>
                           <p className="text-sm font-bold text-gray-900">Director / Manager</p>
                           <p className="text-xs text-gray-600">Empresa Internacional de {selectedEmbajador.country}</p>
                        </div>
                     </div>
                     <p className="text-sm text-gray-700 leading-relaxed pt-2 border-t border-gray-200">
                        Egresado destacado con amplia experiencia internacional. Actúa como puente entre la comunidad alumni y nuevas oportunidades en {selectedEmbajador.country}.
                     </p>
                  </div>

                  <div>
                     <h4 className="text-sm font-bold text-gray-900 mb-3">Áreas en las que puede apoyar:</h4>
                     <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-cyan-50 text-cyan-800 rounded-md text-xs font-semibold border border-cyan-100">Mentoría</span>
                        <span className="px-3 py-1 bg-blue-50 text-blue-800 rounded-md text-xs font-semibold border border-blue-100">Networking</span>
                        <span className="px-3 py-1 bg-purple-50 text-purple-800 rounded-md text-xs font-semibold border border-purple-100">Empleabilidad global</span>
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-semibold border border-gray-200">Referidos</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* 11. Modal "Solicitar contacto" */}
      {showContactModal && selectedEmbajador && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white">
                  <h3 className="font-bold text-gray-900 text-lg">Contactar a Embajador</h3>
                  <button onClick={() => setShowContactModal(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="p-6 space-y-4">
                  <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100 flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 font-bold text-sm">
                        {selectedEmbajador.name.charAt(0)}
                     </div>
                     <div>
                        <p className="text-xs text-gray-500 font-medium">Enviar solicitud a:</p>
                        <p className="text-sm font-bold text-[#11216a]">{selectedEmbajador.name}</p>
                     </div>
                  </div>

                  <div>
                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">Motivo de contacto *</label>
                     <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700">
                        <option value="">Selecciona un motivo...</option>
                        <option>Mentoría profesional</option>
                        <option>Consulta sobre país/mercado laboral</option>
                        <option>Networking</option>
                        <option>Empleabilidad internacional</option>
                        <option>Evento o charla</option>
                        <option>Otro</option>
                     </select>
                  </div>

                  <div>
                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">Mensaje *</label>
                     <textarea 
                        className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] min-h-[100px] resize-none"
                        placeholder="Escribe un mensaje breve para presentarte y explicar el motivo de tu contacto..."
                     ></textarea>
                     <p className="text-[10px] text-gray-500 mt-1">El embajador recibirá una notificación en su correo con tu mensaje.</p>
                  </div>
               </div>

               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button onClick={() => setShowContactModal(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={() => { setShowContactModal(false); showToast("Solicitud enviada correctamente."); }} className="px-5 py-2 bg-[#11216a] text-white rounded-lg text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors flex items-center gap-2">
                     <Send className="w-4 h-4 ml-0.5" /> Enviar solicitud
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
}
