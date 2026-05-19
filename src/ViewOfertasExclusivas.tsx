import React, { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Briefcase,
  Monitor,
  CircleDollarSign,
  Users,
  Clock,
  Facebook,
  Linkedin,
  Share2,
  Bookmark,
  Building,
  MoreVertical,
  ThumbsUp,
  ThumbsDown,
  X, // Changed to X for clear intention, even though it could be Twitter/X. Using plain X icon for Twitter or just a typical share icon. Let's use Twitter icon from Lucide but lucide-react doesn't have "X" as twitter. It has "Twitter".
  Twitter,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Check,
  CheckCircle,
  FileText
} from "lucide-react";

export function ViewOfertasExclusivas() {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [activeFiltersCount, setActiveFiltersCount] = useState(1);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  
  // Toasts
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleApplyClick = (oferta: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedOffer(oferta);
    setIsApplyModalOpen(true);
  };

  const handleOpenDetail = (oferta: any) => {
    setSelectedOffer(oferta);
    setIsDetailModalOpen(true);
  };

  const handleApplyConfirm = () => {
    setIsApplyModalOpen(false);
    setIsDetailModalOpen(false);
    showToast("Postulación enviada correctamente.");
  };

  const mockOfertas = [
    {
      id: 1,
      cargo: "Practicante de People Analytics",
      empresa: "CREDICORP CAPITAL SERVICIOS FINANCIEROS S.A.",
      ubicacion: "Lima, Lima, Perú",
      tipo: "Práctica",
      modalidad: "Híbrido",
      sueldo: null,
      postulaciones: 10,
      tags: ["Ingeniería informática y de sistemas", "Ingeniería Empresarial y de Sistemas", "Ingeniería de Sistemas de Información", "Indiferente de 0 a más de 20 años de experiencia", "Inglés"],
      fecha: "6 de May, 2026",
      riahRecomienda: true
    },
    {
      id: 2,
      cargo: "Practicante de Tecnología",
      empresa: "CREDICORP CAPITAL SERVICIOS FINANCIEROS S.A.",
      ubicacion: "Lima, Lima, Perú",
      tipo: "Práctica",
      modalidad: "Híbrido",
      sueldo: null,
      postulaciones: 10,
      tags: ["Ingeniería informática y de sistemas", "Ingeniería de Sistemas de Información", "Ingeniería Industrial", "Indiferente de 0 a más de 20 años de experiencia", "Inglés"],
      fecha: "5 de May, 2026",
      riahRecomienda: true
    },
    {
      id: 3,
      cargo: "PRACTICANTE DE CONTROL PÉRDIDAS – ANÁLISIS COMERCIAL",
      empresa: "LUZ DEL SUR S.A.A.",
      ubicacion: "Lima, Lima, Perú",
      tipo: "Práctica",
      modalidad: "Presencial",
      sueldo: null,
      postulaciones: 3,
      tags: ["Administración", "Administración de Empresas", "Administración y Emprendimiento", "Indiferente de 0 a más de 20 años de experiencia"],
      fecha: "15 de May, 2026",
      riahRecomienda: false
    },
    {
      id: 4,
      cargo: "PRACTICANTE DE ANÁLISIS DE RECLAMOS - COMERCIAL",
      empresa: "LUZ DEL SUR S.A.A.",
      ubicacion: "Lima, Lima, Perú",
      tipo: "Práctica",
      modalidad: "Presencial",
      sueldo: null,
      postulaciones: 0,
      tags: ["Administración", "Administración de Empresas", "Administración y Emprendimiento", "Indiferente de 0 a más de 20 años de experiencia"],
      fecha: "15 de May, 2026",
      riahRecomienda: false
    },
    {
      id: 5,
      cargo: "Analista de Infraestructura",
      empresa: "INSTITUTO CULTURAL PERUANO NORTEAMERICANO",
      ubicacion: "Lima, Lima, Perú",
      tipo: "Profesional",
      modalidad: "Presencial",
      sueldo: null,
      postulaciones: 0,
      tags: ["Ingeniería Civil", "Junior de 2 a 5 años de experiencia"],
      fecha: "15 de May, 2026",
      riahRecomienda: false
    },
    {
      id: 6,
      cargo: "EJECUTIVO DE INTELIGENCIA COMERCIAL Y VENTAS",
      empresa: "MILAN GOURMET S.A.C.",
      ubicacion: "Lima, Lima, Perú",
      tipo: "Trabajo para estudiantes",
      modalidad: "Híbrido",
      sueldo: "S/ 1,200",
      postulaciones: 1,
      tags: ["Administración de Empresas", "Comunicaciones", "Marketing", "Sin experiencia de 0 a 2 años de experiencia"],
      fecha: "15 de May, 2026",
      riahRecomienda: false
    },
    {
      id: 7,
      cargo: "Pasantía en Gestión Ambiental y Conservación de Humedales | Municipalidad de Lima",
      empresa: "Dirección de Empleabilidad y Alumni",
      ubicacion: "Lima, Lima, Perú",
      tipo: "Práctica",
      modalidad: "Presencial",
      sueldo: null,
      postulaciones: 1,
      tags: ["Ingeniería Ambiental", "Gestión ambiental empresarial", "Administración y gestión ambiental", "Sin experiencia"],
      fecha: "13 de May, 2026",
      riahRecomienda: false
    },
    {
      id: 8,
      cargo: "Asesor de ventas Part Time / Practicas",
      empresa: "BIDERCORP",
      ubicacion: "Lima, Lima, Perú",
      tipo: "Profesional",
      modalidad: "Híbrido",
      sueldo: "S/ 1,200",
      postulaciones: 2,
      tags: ["Administración de Negocios Internacionales", "Administración", "Administración de Empresas", "Indiferente de 0 a más de 20 años de experiencia"],
      fecha: "13 de May, 2026",
      riahRecomienda: false
    }
  ];

  const getTipoOfertaClass = (tipo: string) => {
    switch (tipo) {
      case "Práctica": return "bg-blue-50 text-blue-600 border-blue-100";
      case "Profesional": return "bg-[#11216a]/10 text-[#11216a] border-[#11216a]/20";
      case "Trabajo para estudiantes": return "bg-purple-50 text-purple-600 border-purple-100";
      default: return "bg-gray-50 text-gray-600 border-gray-200";
    }
  };

  const getModalidadClass = (modalidad: string) => {
    switch (modalidad) {
      case "Híbrido": return "text-[#11216a] bg-blue-50";
      case "Remoto": return "text-cyan-600 bg-cyan-50";
      case "Presencial": return "text-gray-600 bg-gray-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const handleSearchClick = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 500); // Simulate network delay
  };

  const filteredOfertas = searchTerm.toLowerCase() === "vacio" || searchTerm.toLowerCase() === "empty" 
    ? [] 
    : mockOfertas;

  return (
    <div className="w-full max-w-7xl mx-auto pb-10 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-3 rounded-xl shadow-xl flex items-center md:gap-3 z-50 animate-in slide-in-from-bottom-5">
           <CheckCircle className="w-5 h-5 hidden md:block" />
           <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* 1. Encabezado principal */}
      <div className="mb-6 lg:mb-8">
         <h1 className="text-2xl font-bold text-gray-900 mb-1">Trabajos exclusivos</h1>
         <p className="text-gray-500">Encuentra tu siguiente oportunidad profesional</p>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Columna principal: Buscador + Filtros + Lista */}
        <div className="flex-1 space-y-6">
          
          {/* 2. Barra de búsqueda principal */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
            <div className="flex flex-col md:flex-row gap-2">
              <div className="flex-1 relative flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden">
                <Search className="w-5 h-5 text-gray-400 absolute left-3" />
                <input 
                  type="text" 
                  placeholder="Cargo, empresa o palabras clave... (Prueba 'vacio' para ver el estado vacío)" 
                  className="w-full pl-10 pr-4 py-2.5 text-sm outline-none bg-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearchClick()}
                />
              </div>
              
              <div className="w-full md:w-56 border border-gray-200 rounded-lg bg-white overflow-hidden relative">
                <select className="w-full pl-3 pr-8 py-2.5 text-sm outline-none bg-transparent appearance-none cursor-pointer text-gray-700">
                  <option value="">Tipo de oferta</option>
                  <option value="profesional">Profesional</option>
                  <option value="practica">Práctica</option>
                  <option value="estudiantes">Trabajo para estudiantes</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>

              <div className="flex gap-2 w-full md:w-auto">
                <button 
                  onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors relative"
                >
                  <SlidersHorizontal className="w-4 h-4" /> Filtros
                  {activeFiltersCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-[#00A3E0] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
                <button 
                  onClick={handleSearchClick}
                  className="flex-1 md:flex-none bg-[#11216a] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <Search className="w-4 h-4 hidden md:block" /> Buscar
                </button>
              </div>
            </div>
          </div>

          {/* 3. Panel de filtros avanzados */}
          {isFiltersOpen && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 animate-in slide-in-from-top-4 duration-200">
              <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                 <h3 className="font-bold text-gray-900 text-sm">Filtros avanzados</h3>
                 <button className="text-xs font-semibold text-[#00A3E0] hover:underline">Limpiar</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 text-sm mt-4">
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Carrera</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]"><option>Todas</option></select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Posgrado</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]"><option>Todos</option></select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Modalidad</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]">
                      <option>Todas</option>
                      <option>Presencial</option>
                      <option>Remoto</option>
                      <option>Híbrido</option>
                    </select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">País</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]"><option>Todos</option></select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Departamento</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]"><option>Todos</option></select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Provincia</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]"><option>Todas</option></select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Jornada</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]">
                      <option>Todas</option><option>Completa</option><option>Part-Time</option><option>Freelance</option><option>Por turno</option><option>Flexible</option>
                    </select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Área de trabajo</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]"><option>Todas</option></select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">¿Ofertas inclusivas?</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]"><option>Indiferente</option><option>Sí</option></select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Fecha de publicación</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]"><option>Todas</option><option>Hoy</option><option>1 semana</option><option>2 semanas</option><option>1 mes</option></select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Años de experiencia (0 a 10+)</label>
                    <input type="range" className="w-full accent-[#00A3E0]" min="0" max="10" />
                 </div>
                 <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Ordenar por</label>
                    <select className="w-full border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-[#11216a]"><option>Más nuevos</option><option>Más vistos</option><option>Con más postulaciones</option></select>
                 </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
                <button className="px-4 py-2 border border-gray-200 text-gray-600 font-semibold text-sm rounded-md hover:bg-gray-50">Limpiar</button>
                <button 
                  onClick={() => {
                    setIsFiltersOpen(false);
                    setActiveFiltersCount(1);
                  }} 
                  className="px-4 py-2 bg-[#11216a] text-white font-semibold text-sm rounded-md hover:bg-opacity-90 shadow-sm"
                >
                  Aplicar filtros
                </button>
              </div>
            </div>
          )}

          {/* 4. Conteo de resultados */}
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-gray-700">
              <strong className="text-[#00A3E0]">{filteredOfertas.length}</strong> trabajos encontrados
            </span>
          </div>

          {/* 5. Lista de ofertas */}
          <div className="space-y-4">
            {isSearching ? (
              <div className="py-20 text-center animate-pulse">
                <Search className="w-10 h-10 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Buscando oportunidades...</p>
              </div>
            ) : filteredOfertas.length > 0 ? (
              filteredOfertas.map((oferta) => (
                <div 
                  key={oferta.id} 
                  onClick={() => handleOpenDetail(oferta)}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:border-[#00A3E0]/30 transition-all cursor-pointer group"
                >
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Logo column */}
                  <div className="shrink-0 flex items-start justify-between">
                     <div className="w-14 h-14 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center p-2 shadow-sm overflow-hidden">
                        {/* Placeholder for company logo */}
                        <Building className="w-6 h-6 text-gray-400 group-hover:scale-110 transition-transform" />
                     </div>
                     <span className="md:hidden text-xs text-gray-500">{oferta.fecha}</span>
                  </div>

                  {/* Main content */}
                  <div className="flex-1 space-y-3 min-w-0">
                    <div>
                      <h3 className="font-bold text-[#11216a] md:text-gray-900 group-hover:text-[#00A3E0] transition-colors leading-tight text-base mb-1 truncate whitespace-normal line-clamp-2">
                        {oferta.cargo}
                      </h3>
                      <p className="text-[#00A3E0] font-semibold text-sm truncate">{oferta.empresa}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                       <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getTipoOfertaClass(oferta.tipo)}`}>
                         {oferta.tipo}
                       </span>
                       {oferta.riahRecomienda && (
                         <span className="px-2 py-0.5 rounded text-[10px] font-bold text-green-800 bg-green-100 border border-green-200 uppercase tracking-wider flex items-center gap-1">
                           <Check className="w-3 h-3" /> RIAH recomienda
                         </span>
                       )}
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500 font-medium">
                       <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {oferta.modalidad}; {oferta.ubicacion}</span>
                       <span className="flex items-center gap-1.5"><Monitor className="w-4 h-4" /> {oferta.modalidad}</span>
                       {oferta.sueldo && <span className="flex items-center gap-1.5 bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 border border-gray-200"><CircleDollarSign className="w-3.5 h-3.5" /> {oferta.sueldo}</span>}
                       <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {oferta.postulaciones} postulaciones</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {oferta.tags.map((tag, i) => (
                        <span key={i} className="inline-block bg-gray-50 text-gray-600 text-[10px] px-2 py-1 rounded-md border border-gray-200 max-w-xs truncate">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right actions */}
                  <div className="md:w-48 shrink-0 flex flex-col justify-between items-end gap-4 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-4">
                     <span className="hidden md:inline-flex text-xs text-gray-500 font-medium">{oferta.fecha}</span>
                     
                     {oferta.riahRecomienda && (
                        <div className="flex items-center gap-1 mt-auto w-full justify-end">
                           <button onClick={(e) => e.stopPropagation()} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors" title="Me interesa">
                             <ThumbsUp className="w-4 h-4" />
                           </button>
                           <button onClick={(e) => e.stopPropagation()} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="No me interesa">
                             <ThumbsDown className="w-4 h-4" />
                           </button>
                        </div>
                     )}

                     <div className="flex flex-wrap md:flex-nowrap items-center w-full justify-between md:justify-end gap-3 mt-auto md:mt-2">
                        <div className="flex gap-2">
                          <button onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-[#00A3E0]" title="Compartir"><Share2 className="w-4 h-4" /></button>
                          <button onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-[#11216a]" title="Guardar"><Bookmark className="w-4 h-4" /></button>
                        </div>
                        <button 
                          onClick={(e) => handleApplyClick(oferta, e)}
                          className="bg-[#11216a] text-white px-5 py-2 rounded-md text-xs font-semibold hover:bg-opacity-90 shadow-sm transition-colors md:w-auto"
                        >
                          Postular
                        </button>
                     </div>
                  </div>
                </div>
              </div>
            ))
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 py-16 px-6 text-center">
                 <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                 </div>
                 <h3 className="font-bold text-gray-900 text-lg mb-2">No encontramos ofertas con estos criterios</h3>
                 <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">Prueba ajustando tus filtros de búsqueda o intenta con palabras clave más generales.</p>
                 <button 
                   onClick={() => setSearchTerm("")}
                   className="px-6 py-2.5 border border-gray-300 text-gray-700 bg-white rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm"
                 >
                   Limpiar filtros
                 </button>
              </div>
            )}
          </div>

          {/* 13. Paginación */}
          <div className="flex items-center justify-center gap-1 pt-6 pb-4">
            <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-100 rounded-md transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center bg-[#11216a] text-white font-bold rounded-md shadow-sm">1</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">2</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">3</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">4</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">5</button>
            <span className="w-8 h-8 flex items-center justify-center text-gray-400">...</span>
            <button className="w-8 h-8 flex items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">10</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-100 rounded-md transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* 12. Panel lateral derecho opcional */}
        <div className="hidden lg:block xl:w-72 shrink-0 space-y-6">
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden text-sm">
              <h3 className="bg-gray-50 border-b border-gray-100 px-4 py-3 font-bold text-gray-900 border-t-4 border-t-[#00A3E0]">
                Resumen de búsqueda
              </h3>
              <div className="p-4 space-y-3">
                 <div className="flex justify-between items-center text-gray-600">
                   <span>Trabajos encontrados:</span>
                   <span className="font-bold text-gray-900">184</span>
                 </div>
                 <div className="flex justify-between items-center text-gray-600">
                   <span>Filtros activos:</span>
                   <span className="font-bold text-[#00A3E0]">1</span>
                 </div>
                 <div className="flex justify-between items-center text-gray-600">
                   <span>Recomendadas (RIAH):</span>
                   <span className="font-bold text-green-600">2</span>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden text-sm">
              <h3 className="bg-gray-50 border-b border-gray-100 px-4 py-3 font-bold text-gray-900">Mis filtros frecuentes</h3>
              <div className="p-4 flex flex-wrap gap-2">
                 <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">Prácticas</span>
                 <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">Híbrido</span>
                 <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">Lima</span>
                 <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">Ing. Sistemas</span>
              </div>
           </div>

           <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
              <div className="w-10 h-10 bg-white shadow-sm border border-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                 <FileText className="w-5 h-5 text-[#11216a]" />
              </div>
              <h4 className="font-bold text-[#11216a] text-sm mb-2">Comprueba tus habilidades</h4>
              <p className="text-xs text-gray-600 mb-4 px-2 leading-relaxed">Completa tus evaluaciones laborales para mejorar las recomendaciones.</p>
              <button className="w-full bg-[#11216a] text-white py-1.5 rounded-md text-xs font-semibold hover:bg-opacity-90 transition-colors shadow-sm">
                Ir a evaluaciones
              </button>
           </div>
           
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden text-sm">
              <h3 className="bg-gray-50 border-b border-gray-100 px-4 py-3 font-bold text-gray-900 border-t-4 border-t-green-500">
                Mis postulaciones activas
              </h3>
              <div className="p-4 text-center">
                 <p className="text-3xl font-bold text-gray-900 mb-1">0</p>
                 <p className="text-xs text-gray-500 mb-4">No tienes postulaciones en curso.</p>
                 <button className="w-full bg-white border border-gray-200 text-gray-700 py-1.5 rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                   Ver historial
                 </button>
              </div>
           </div>
        </div>
      </div>

      {/* 8. Modal de detalle de oferta */}
      {isDetailModalOpen && selectedOffer && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               {/* Modal Header */}
               <div className="px-6 py-4 flex justify-between items-start border-b border-gray-100 shrink-0">
                  <div className="flex gap-4">
                     <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center p-2 shadow-sm shrink-0">
                        <Building className="w-8 h-8 text-gray-400" />
                     </div>
                     <div>
                        <h2 className="text-lg md:text-xl font-bold text-gray-900 leading-tight mb-1">{selectedOffer.cargo}</h2>
                        <p className="text-[#00A3E0] font-semibold text-sm mb-2">{selectedOffer.empresa}</p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 font-medium">
                           <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {selectedOffer.ubicacion}</span>
                           <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Publicado el {selectedOffer.fecha}</span>
                        </div>
                     </div>
                  </div>
                  <button onClick={() => setIsDetailModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200 shadow-sm shrink-0">
                     <X className="w-4 h-4" />
                  </button>
               </div>

               {/* Modal Body */}
               <div className="p-6 overflow-y-auto flex-1 bg-gray-50/50">
                  <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b border-gray-200">
                     <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider border ${getTipoOfertaClass(selectedOffer.tipo)}`}>{selectedOffer.tipo}</span>
                     <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider border ${getModalidadClass(selectedOffer.modalidad)} border-opacity-20`}>{selectedOffer.modalidad}</span>
                     {selectedOffer.sueldo && <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-gray-200 text-gray-700 uppercase tracking-wider border border-gray-300">{selectedOffer.sueldo}</span>}
                     {selectedOffer.riahRecomienda && (
                        <span className="px-2.5 py-1 rounded-md text-xs font-bold text-green-800 bg-green-100 border border-green-200 uppercase tracking-wider flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> RIAH recomienda
                        </span>
                     )}
                  </div>

                  <div className="space-y-6">
                     <section>
                       <h3 className="font-bold text-gray-900 text-base mb-3">Descripción del puesto</h3>
                       <p className="text-sm text-gray-600 leading-relaxed text-justify">
                          Buscamos un {selectedOffer.cargo} dinámico y proactivo para unirse a nuestro equipo. El candidato ideal será responsable de apoyar en diversas tareas asignadas, participando activamente en proyectos en curso y aportando nuevas ideas para la mejora continua del área.
                       </p>
                       <p className="text-sm text-gray-600 leading-relaxed text-justify mt-2">
                          Tendrás la oportunidad de aprender de profesionales experimentados, desarrollar tus habilidades en un entorno real y contribuir al éxito de objetivos clave dentro de la organización.
                       </p>
                     </section>

                     <section>
                       <h3 className="font-bold text-gray-900 text-base mb-3">Requisitos principales</h3>
                       <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
                          <li>Estudiante o egresado de carreras afines al puesto.</li>
                          <li>Disponibilidad para trabajar en modalidad {selectedOffer.modalidad.toLowerCase()}.</li>
                          <li>Conocimientos intermedios en herramientas relevantes para el área.</li>
                          <li>Competencias: proactividad, trabajo en equipo y enfoque en resultados.</li>
                       </ul>
                     </section>

                     <section>
                       <h3 className="font-bold text-gray-900 text-base mb-3">Beneficios</h3>
                       <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
                          <li>Convenio y todos los beneficios de ley (según corresponda).</li>
                          <li>Capacitación constante y excelente clima laboral.</li>
                          <li>Oportunidades de línea de carrera.</li>
                       </ul>
                     </section>

                     <section>
                       <h3 className="font-bold text-gray-900 text-base mb-3">Etiquetas Requeridas</h3>
                       <div className="flex flex-wrap gap-2">
                          {selectedOffer.tags.map((tag: string, i: number) => (
                             <span key={i} className="inline-block bg-white text-gray-600 text-xs px-2.5 py-1.5 rounded-md border border-gray-200 font-medium">
                               {tag}
                             </span>
                          ))}
                       </div>
                     </section>
                  </div>
               </div>

               {/* Modal Footer */}
               <div className="px-6 py-4 bg-white border-t border-gray-100 shrink-0 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
                     <button className="p-2 border border-gray-200 rounded-md text-gray-500 hover:text-[#11216a] hover:bg-blue-50 transition-colors shadow-sm shrink-0" title="Guardar">
                        <Bookmark className="w-4 h-4" />
                     </button>
                     <button className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-md text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm shrink-0">
                        <Share2 className="w-4 h-4" /> Compartir
                     </button>
                  </div>
                  <div className="flex gap-3 w-full md:w-auto">
                     <button onClick={() => setIsDetailModalOpen(false)} className="flex-1 md:flex-none px-4 py-2 bg-white border border-gray-300 text-gray-700 font-semibold text-sm rounded-md hover:bg-gray-50 shadow-sm transition-colors">
                        Cerrar
                     </button>
                     <button onClick={(e) => handleApplyClick(selectedOffer, e)} className="flex-1 md:flex-none px-6 py-2 bg-[#11216a] text-white font-semibold text-sm rounded-md hover:bg-opacity-90 shadow-sm transition-colors">
                        Postular ahora
                     </button>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* 9. Modal de Postulación */}
      {isApplyModalOpen && selectedOffer && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                  <h3 className="font-bold text-gray-900 text-lg">Postular a esta oferta</h3>
                  <button onClick={() => setIsApplyModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 bg-white border border-gray-200 rounded-md shadow-sm transition-colors">
                     <X className="w-4 h-4" />
                  </button>
               </div>
               
               <div className="p-6 pb-2 space-y-6">
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-start gap-4">
                     <div className="w-10 h-10 bg-white border border-gray-200 rounded-md flex items-center justify-center shrink-0 shadow-sm">
                        <Building className="w-5 h-5 text-[#11216a]" />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#11216a] text-sm leading-tight mb-1">{selectedOffer.cargo}</h4>
                        <p className="text-xs font-semibold text-gray-600">{selectedOffer.empresa}</p>
                     </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                     <h4 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" /> Confirmar CV
                     </h4>
                     <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-md">
                        <div className="flex items-center gap-2">
                           <FileText className="w-5 h-5 text-red-500" />
                           <span className="text-sm font-semibold text-gray-700">cv-andrea-castro-2026.pdf</span>
                        </div>
                        <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded uppercase">Principal</span>
                     </div>
                  </div>

                  <div className="space-y-3">
                     <label className="flex items-start gap-3 cursor-pointer group">
                        <div className="relative flex items-start pt-1">
                          <input type="checkbox" className="w-4 h-4 accent-[#11216a] cursor-pointer" defaultChecked />
                        </div>
                        <span className="text-sm text-gray-700 leading-snug group-hover:text-gray-900">Acepto compartir la información de mi perfil estructurado y mi CV con la empresa para este proceso de selección.</span>
                     </label>
                  </div>

                  <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Mensaje para la empresa (Opcional)</label>
                     <textarea 
                        className="w-full bg-white border border-gray-300 rounded-md px-3 py-3 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] shadow-sm min-h-[100px] transition-colors"
                        placeholder="Destaca brevemente por qué eres el candidato ideal..."
                     ></textarea>
                  </div>
               </div>

               <div className="px-6 py-4 flex justify-end gap-3 rounded-b-xl border-t border-gray-100 bg-gray-50 mt-4">
                  <button onClick={() => setIsApplyModalOpen(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={handleApplyConfirm} className="px-6 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors flex items-center gap-2">
                     <Check className="w-4 h-4" /> Confirmar postulación
                  </button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
