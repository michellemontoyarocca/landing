import React, { useState } from "react";
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  Share2,
  Bookmark,
  Building,
  Star,
  Globe,
  ArrowRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Flag,
  X,
  FileText
} from "lucide-react";

export function ViewOfertasEnLaRed() {
  const [searchTerm, setSearchTerm] = useState("");
  const [tipoOferta, setTipoOferta] = useState("Todas");
  const [activeChip, setActiveChip] = useState("");
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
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

  const handleReportClick = (oferta: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedOffer(oferta);
    setIsReportModalOpen(true);
  };

  const mockOfertas = [
    {
      id: 1,
      cargo: "Asesor senior gestión remota ventas portabilidad horario a escoge",
      empresa: "Atento",
      ubicacion: "Comas, Lima, Perú",
      tipo: "Tiempo Completo",
      fecha: "15 de May, 2026",
      destacado: true,
      externa: true,
      fuente: "Talent"
    },
    {
      id: 2,
      cargo: "Asesor Senior gestión remota escoge tu horario sueldo fijo / bono",
      empresa: "Atento",
      ubicacion: "Cajamarca, Cajamarca, Perú",
      tipo: "Tiempo Completo",
      fecha: "15 de May, 2026",
      destacado: true,
      externa: true,
      fuente: "Talent"
    },
    {
      id: 3,
      cargo: "Cocinero y ayudante de cocina",
      empresa: "Estimar",
      ubicacion: "Comas, Lima, Perú",
      tipo: "Tiempo determinado",
      fecha: "15 de May, 2026",
      destacado: true,
      externa: true,
      fuente: "HiringRoom"
    },
    {
      id: 4,
      cargo: "Consultor/a SAP ABAP – Remoto en LATAM - Perú",
      empresa: "SAPINDEX",
      ubicacion: "Lima District, Lima Region, Perú",
      tipo: "Full Time",
      fecha: "15 de May, 2026",
      externa: true,
      fuente: "SmartRecruiters"
    },
    {
      id: 5,
      cargo: "Ingeniero SSOMA - Apurímac",
      empresa: "SGS",
      ubicacion: "Cusco, Cusco, Perú",
      tipo: "Full-time",
      fecha: "15 de May, 2026",
      externa: true,
      fuente: "Talent"
    },
    {
      id: 6,
      cargo: "ANALISTA DE ESTADOS FINANCIEROS - SUPLENCIA DE MATERNIDAD",
      empresa: "Alicorp S.A.A.",
      ubicacion: "Callao Region, Perú",
      tipo: "Contrato",
      fecha: "14 de May, 2026",
      externa: true,
      fuente: "SmartRecruiters"
    },
    {
      id: 7,
      cargo: "On-Site Technical Support (ANALISTA MOVILES)",
      empresa: "Stefanini",
      ubicacion: "Lima, Lima Region, Perú",
      tipo: "Effective",
      fecha: "16 de May, 2026",
      externa: true,
      fuente: "HiringRoom"
    },
    {
      id: 8,
      cargo: "Practicante Profesional de Gestión de Mantenimiento - planta | Cerro Lindo",
      empresa: "Programa de Prácticas Nexa - Perú",
      ubicacion: "Pampa Chacra, Ica, Perú",
      tipo: "Práctica",
      fecha: "15 de May, 2026",
      externa: true,
      fuente: "Talent"
    },
    {
      id: 9,
      cargo: "Asesor de Ventas Claro - Flexibilidad de Horarios",
      empresa: "V & V TELESERVICIOS E.I.R.L",
      ubicacion: "Independencia, Lima, Perú",
      tipo: "Part time",
      fecha: "15 de May, 2026",
      externa: true,
      fuente: "Talent"
    }
  ];

  const handleSearchClick = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 500); 
  };

  const handleChipClick = (chip: string) => {
    if (activeChip === chip) {
      setActiveChip("");
    } else {
      setActiveChip(chip);
      handleSearchClick();
    }
  };

  const filteredOfertas = (searchTerm.toLowerCase() === "vacio" || searchTerm.toLowerCase() === "empty")
    ? [] 
    : mockOfertas.filter(o => {
      if (activeChip === "Destacados" && !o.destacado) return false;
      if (activeChip === "Lima" && !o.ubicacion.includes("Lima")) return false;
      if (activeChip === "Remoto" && !o.cargo.toLowerCase().includes("remoto")) return false;
      if (tipoOferta !== "Todas") {
         if (tipoOferta === "Tiempo completo" && (o.tipo !== "Tiempo Completo" && o.tipo !== "Full Time" && o.tipo !== "Full-time")) return false;
         if (tipoOferta === "Part time" && o.tipo !== "Part time") return false;
      }
      return true;
    });

  const getTipoBadgeClass = (tipo: string) => {
    const t = tipo.toLowerCase();
    if (t.includes("completo") || t.includes("full") || t.includes("effective")) return "bg-gray-100 text-gray-700";
    if (t.includes("part")) return "bg-sky-100 text-sky-700";
    if (t.includes("remoto")) return "bg-green-100 text-green-700";
    if (t.includes("determinado") || t.includes("con")) return "bg-orange-100 text-orange-700";
    return "bg-gray-100 text-gray-700";
  };

  const quickFilters = [
    "Remoto", "Lima", "Tiempo completo", "Part time", "Destacados", "Últimos 7 días", "Sin experiencia"
  ];

  return (
    <div className="w-full max-w-7xl mx-auto pb-10 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-3 rounded-xl shadow-xl flex items-center md:gap-3 z-50 animate-in slide-in-from-bottom-5">
           <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* 1. Encabezado principal */}
      <div className="mb-6 lg:mb-8 border-b border-gray-200 pb-4">
         <h1 className="text-2xl font-bold text-gray-900 mb-1">Ofertas en la red</h1>
         <p className="text-sm text-gray-500 font-medium">{filteredOfertas.length} trabajos encontrados</p>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Columna principal */}
        <div className="flex-1 space-y-6 min-w-0">
          
          {/* 2. Barra de búsqueda */}
          <div className="space-y-4">
             <div className="flex flex-col md:flex-row gap-3">
               <div className="flex-1 relative flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden focus-within:border-[#11216a] focus-within:ring-1 focus-within:ring-[#11216a] transition-all">
                 <Search className="w-5 h-5 text-gray-400 absolute left-3" />
                 <input 
                   type="text" 
                   placeholder="Buscar por palabras... (Prueba 'vacio')" 
                   className="w-full pl-10 pr-4 py-3 text-sm outline-none bg-transparent"
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   onKeyDown={(e) => e.key === 'Enter' && handleSearchClick()}
                 />
               </div>
               
               <div className="w-full md:w-64 border border-gray-300 rounded-lg bg-white overflow-hidden relative focus-within:border-[#11216a] focus-within:ring-1 focus-within:ring-[#11216a] transition-all">
                 <select 
                   className="w-full pl-3 pr-8 py-3 text-sm outline-none bg-transparent appearance-none cursor-pointer text-gray-700"
                   value={tipoOferta}
                   onChange={(e) => {
                     setTipoOferta(e.target.value);
                     handleSearchClick();
                   }}
                 >
                   <option value="Todas">Todas</option>
                   <option value="Tiempo completo">Tiempo completo</option>
                   <option value="Tiempo determinado">Tiempo determinado</option>
                   <option value="Full Time">Full Time</option>
                   <option value="Part time">Part time</option>
                   <option value="Remoto">Remoto</option>
                   <option value="Contract">Contract</option>
                   <option value="Temporary">Temporary</option>
                   <option value="Other">Other</option>
                 </select>
                 <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                   <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                 </div>
               </div>

               <button 
                 onClick={handleSearchClick}
                 className="w-full md:w-auto bg-[#11216a] text-white px-8 py-3 rounded-lg text-sm font-semibold hover:bg-opacity-90 flex items-center justify-center shadow-md transition-colors shrink-0"
               >
                 Buscar
               </button>
             </div>

             {/* 6. Texto informativo */}
             <div className="bg-blue-50 border border-blue-100/50 rounded-lg p-3 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <p className="text-xs md:text-sm text-blue-800 leading-relaxed">
                   Estas oportunidades provienen de portales externos conectados a la red de empleabilidad. Al postular, podrías ser redirigido a una página externa.
                </p>
             </div>

             {/* 10. Chips de filtros rápidos */}
             <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {quickFilters.map((chip, i) => (
                  <button 
                    key={i}
                    onClick={() => handleChipClick(chip)}
                    className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${activeChip === chip ? 'bg-[#11216a] text-white border-[#11216a]' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
                  >
                    {chip}
                  </button>
                ))}
             </div>
          </div>

          {/* 4. Lista de ofertas externas */}
          <div className="space-y-4">
            {isSearching ? (
              <div className="py-20 text-center animate-pulse border border-gray-100 rounded-xl">
                <Search className="w-10 h-10 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Buscando oportunidades externas...</p>
              </div>
            ) : filteredOfertas.length > 0 ? (
              filteredOfertas.map((oferta) => (
                <div 
                  key={oferta.id} 
                  onClick={() => handleOpenDetail(oferta)}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:border-gray-300 transition-all cursor-pointer group flex flex-col md:flex-row gap-5"
                >
                   {/* Logo column */}
                   <div className="shrink-0 flex items-start justify-between">
                      <div className="w-16 h-16 bg-white border border-gray-100 rounded-xl flex items-center justify-center p-2 shadow-sm shrink-0 group-hover:shadow-md transition-shadow">
                         <Building className="w-8 h-8 text-gray-300" />
                      </div>
                      <span className="md:hidden text-xs font-medium text-gray-500">{oferta.fecha}</span>
                   </div>

                   {/* Main content */}
                   <div className="flex-1 min-w-0 flex flex-col justify-center">
                     <div>
                       <h3 className="font-bold text-[#11216a] text-lg mb-1 leading-tight flex items-start gap-2 group-hover:text-blue-700 transition-colors">
                         <span className="truncate whitespace-normal line-clamp-2">{oferta.cargo}</span>
                         <ExternalLink className="w-4 h-4 mt-1 text-gray-400 shrink-0" />
                       </h3>
                       <p className="text-gray-600 font-medium text-sm mb-2.5 truncate">{oferta.empresa}</p>
                     </div>

                     <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500 font-medium mb-3">
                        <span className="flex items-center gap-1.5 truncate"><MapPin className="w-3.5 h-3.5" /> {oferta.ubicacion}</span>
                        <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" /> {oferta.tipo}</span>
                     </div>

                     <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold text-violet-700 bg-violet-100 flex items-center gap-1 uppercase tracking-wider">
                          <Globe className="w-3 h-3" /> Externa
                        </span>
                        {oferta.destacado && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold text-yellow-700 bg-yellow-100 flex items-center gap-1 uppercase tracking-wider">
                            <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" /> Destacado
                          </span>
                        )}
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getTipoBadgeClass(oferta.tipo)}`}>
                          {oferta.tipo}
                        </span>
                     </div>
                   </div>

                   {/* Right actions */}
                   <div className="md:w-36 shrink-0 flex flex-col justify-between items-end gap-4 md:border-l border-gray-100 md:pl-5">
                      <span className="hidden md:inline-flex text-xs text-gray-500 font-medium">{oferta.fecha}</span>
                      
                      <div className="flex items-center gap-1 md:mt-2">
                         <button onClick={(e) => { e.stopPropagation(); showToast("Oferta guardada."); }} className="p-2 text-gray-400 hover:text-[#11216a] hover:bg-gray-50 rounded-md transition-colors" title="Guardar">
                           <Bookmark className="w-4 h-4" />
                         </button>
                         <button onClick={(e) => { e.stopPropagation(); showToast("Enlace copiado."); }} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors" title="Compartir">
                           <Share2 className="w-4 h-4" />
                         </button>
                         <button onClick={(e) => handleReportClick(oferta, e)} className="p-2 text-red-300 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Reportar">
                           <Flag className="w-4 h-4" />
                         </button>
                      </div>

                      <button 
                        onClick={(e) => handleApplyClick(oferta, e)}
                        className="w-full bg-[#11216a] text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-opacity-90 shadow-sm transition-colors flex items-center justify-center gap-1.5"
                      >
                        Postular <ArrowRight className="w-3 h-3" />
                      </button>
                   </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 py-16 px-6 text-center">
                 <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                 </div>
                 <h3 className="font-bold text-gray-900 text-lg mb-2">No encontramos ofertas externas con estos criterios</h3>
                 <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">Prueba ajustando tus palabras clave o tipo de oferta para encontrar más resultados.</p>
                 <button 
                   onClick={() => { setSearchTerm(""); setActiveChip(""); setTipoOferta("Todas"); }}
                   className="px-6 py-2.5 border border-gray-300 text-gray-700 bg-white rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm"
                 >
                   Limpiar búsqueda
                 </button>
              </div>
            )}
          </div>

          {/* 12. Paginación */}
          {filteredOfertas.length > 0 && (
             <div className="flex items-center justify-center gap-1 xl:gap-2 pt-6 pb-2">
               <button className="w-8 h-8 flex items-center justify-center font-bold text-gray-500 hover:bg-gray-100 rounded-md transition-colors shadow-sm">
                 <ChevronLeft className="w-4 h-4" />
               </button>
               <button className="w-8 h-8 flex items-center justify-center bg-[#11216a] text-white font-bold rounded-md shadow-sm">1</button>
               <button className="w-8 h-8 flex items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">2</button>
               <button className="w-8 h-8 flex items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">3</button>
               <button className="w-8 h-8 flex items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">4</button>
               <button className="hidden sm:flex w-8 h-8 items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">5</button>
               <span className="w-8 h-8 flex items-center justify-center text-gray-400">...</span>
               <button className="w-8 h-8 flex items-center justify-center text-gray-600 font-semibold hover:bg-gray-100 rounded-md transition-colors">19</button>
               <button className="w-8 h-8 flex items-center justify-center font-bold text-gray-500 hover:bg-gray-100 rounded-md transition-colors shadow-sm">
                 <ChevronRight className="w-4 h-4" />
               </button>
             </div>
          )}

        </div>

        {/* 11. Panel lateral derecho */}
        <div className="hidden lg:block xl:w-72 shrink-0 space-y-6">
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden text-sm">
              <h3 className="bg-gray-50 border-b border-gray-100 px-5 py-3 font-bold text-gray-900 border-t-4 border-t-indigo-500">
                Resumen
              </h3>
              <div className="p-5 space-y-3">
                 <div className="flex justify-between items-center">
                   <span className="text-gray-600 font-medium">Ofertas externas:</span>
                   <span className="font-bold text-gray-900">181</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-gray-600 font-medium">Destacadas:</span>
                   <span className="font-bold text-yellow-600">2</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-gray-600 font-medium">Páginas:</span>
                   <span className="font-bold text-gray-500">19</span>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden text-sm">
              <h3 className="bg-gray-50 border-b border-gray-100 px-5 py-3 font-bold text-gray-900">Fuentes externas</h3>
              <div className="p-5">
                 <div className="flex flex-wrap gap-2">
                   <span className="bg-gray-100 border border-gray-200 text-gray-600 px-2.5 py-1 rounded-md text-xs font-semibold">Talent</span>
                   <span className="bg-gray-100 border border-gray-200 text-gray-600 px-2.5 py-1 rounded-md text-xs font-semibold">HiringRoom</span>
                   <span className="bg-gray-100 border border-gray-200 text-gray-600 px-2.5 py-1 rounded-md text-xs font-semibold">SmartRecruiters</span>
                 </div>
                 <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-100 text-center">ATS conectados globalmente</p>
              </div>
           </div>

           <div className="bg-amber-50 border border-amber-100/50 rounded-xl p-5 text-center shadow-sm">
              <div className="w-10 h-10 bg-white shadow-sm border border-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                 <FileText className="w-5 h-5 text-amber-600" />
              </div>
              <h4 className="font-bold text-amber-900 text-sm mb-2">Consejo antes de postular</h4>
              <p className="text-xs text-amber-700/80 mb-4 px-1 leading-relaxed">Antes de postular en una fuente externa, revisa bien los requisitos y manten tu CV actualizado.</p>
              <button className="w-full bg-white text-gray-700 border border-gray-300 py-2 rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                Actualizar mi perfil
              </button>
           </div>
        </div>
      </div>

      {/* 7. Modal de detalle de oferta */}
      {isDetailModalOpen && selectedOffer && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               {/* Modal Header */}
               <div className="px-6 py-5 flex justify-between items-start border-b border-gray-100 shrink-0">
                  <div className="flex gap-4">
                     <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center p-2 shadow-sm shrink-0">
                        <Building className="w-8 h-8 text-gray-400" />
                     </div>
                     <div>
                        <h2 className="text-xl font-bold text-gray-900 leading-tight mb-2 flex flex-wrap items-center gap-2">
                           {selectedOffer.cargo}
                        </h2>
                        <p className="text-gray-600 font-semibold mb-2">{selectedOffer.empresa}</p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 font-medium">
                           <span className="flex items-center gap-1.5 text-violet-700 bg-violet-50 px-2 py-0.5 rounded border border-violet-100"><Globe className="w-3.5 h-3.5" /> Fuente: {selectedOffer.fuente}</span>
                           <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {selectedOffer.ubicacion}</span>
                           <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {selectedOffer.fecha}</span>
                        </div>
                     </div>
                  </div>
                  <button onClick={() => setIsDetailModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200 shadow-sm shrink-0">
                     <X className="w-5 h-5" />
                  </button>
               </div>

               {/* Modal Body */}
               <div className="p-6 overflow-y-auto flex-1 bg-gray-50/50">
                  <div className="bg-blue-50 border border-blue-100/50 rounded-lg p-3 flex items-start gap-3 mb-6">
                     <AlertCircle className="w-5 h-5 text-blue-500 shrink-0" />
                     <p className="text-sm text-blue-800 leading-relaxed">
                        Esta oferta pertenece a una fuente externa. Verifica la información antes de postular en el sitio de destino.
                     </p>
                  </div>

                  <div className="space-y-6">
                     <section>
                       <h3 className="font-bold text-gray-900 text-base mb-3">Resumen de la posición</h3>
                       <p className="text-sm text-gray-600 leading-relaxed text-justify">
                          Nos encontramos en búsqueda de un {selectedOffer.cargo} para sumarse a nuestro equipo. La posición requiere un perfil analítico, orientado a resultados y con capacidad de adaptación en entornos dinámicos. Responsabilidades principales incluyen el seguimiento de KPIs, gestión documental y coordinación interdepartamental.
                       </p>
                     </section>

                     <section>
                       <h3 className="font-bold text-gray-900 text-base mb-3">Requisitos</h3>
                       <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
                          <li>Experiencia previa en roles similares (deseable).</li>
                          <li>Nivel intermedio/avanzado de herramientas informáticas requeridas por el rol.</li>
                          <li>Excelentes habilidades de comunicación y trabajo en equipo.</li>
                          <li>Disponibilidad inmediata.</li>
                       </ul>
                     </section>
                  </div>
               </div>

               {/* Modal Footer */}
               <div className="px-6 py-4 bg-white border-t border-gray-100 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-md text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors shadow-sm w-full sm:w-auto justify-center">
                     <Bookmark className="w-4 h-4" /> Guardar
                  </button>
                  <div className="flex gap-3 w-full sm:w-auto">
                     <button onClick={() => setIsDetailModalOpen(false)} className="flex-1 sm:flex-none px-4 py-2 bg-white border border-gray-300 text-gray-700 font-semibold text-sm rounded-md hover:bg-gray-50 shadow-sm transition-colors">
                        Cerrar
                     </button>
                     <button onClick={(e) => handleApplyClick(selectedOffer, e)} className="flex-1 sm:flex-none px-6 py-2 bg-[#11216a] text-white font-semibold text-sm rounded-md hover:bg-opacity-90 shadow-sm transition-colors flex items-center justify-center gap-1.5">
                        Postular <ExternalLink className="w-4 h-4" />
                     </button>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* 8. Modal de postulación externa */}
      {isApplyModalOpen && selectedOffer && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
                  <h3 className="font-bold text-gray-900 text-lg">Postular a oferta externa</h3>
                  <button onClick={() => setIsApplyModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200 shadow-sm">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="p-6 text-center space-y-5">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-2">
                     <Globe className="w-8 h-8 text-blue-500" />
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-gray-900 text-base leading-tight mb-1 px-4">{selectedOffer.cargo}</h4>
                    <p className="text-sm font-semibold text-gray-500 mb-4">{selectedOffer.empresa}</p>
                  </div>

                  <p className="text-sm text-gray-600 leading-relaxed px-4">
                     Serás redirigido a una plataforma externa ({selectedOffer.fuente}) para continuar con la postulación a este puesto.
                  </p>
               </div>

               <div className="px-6 py-5 bg-gray-50 border-t border-gray-100 shrink-0 flex gap-3">
                  <button onClick={() => setIsApplyModalOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={() => { setIsApplyModalOpen(false); setIsDetailModalOpen(false); }} className="flex-1 px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors flex items-center justify-center gap-1.5">
                     Continuar <ArrowRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* Modal de Reporte */}
      {isReportModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
                  <h3 className="font-bold text-gray-900 text-base">Reportar oferta</h3>
                  <button onClick={() => setIsReportModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200 shadow-sm">
                     <X className="w-4 h-4" />
                  </button>
               </div>
               <div className="p-5">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Motivo del reporte</label>
                  <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] shadow-sm cursor-pointer mb-4">
                     <option>Oferta falsa / Spam</option>
                     <option>Información engañosa</option>
                     <option>Contenido inapropiado</option>
                     <option>Enlace caído o roto</option>
                     <option>Otro</option>
                  </select>
                  <textarea 
                     className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] shadow-sm min-h-[80px]"
                     placeholder="Añade más detalles (opcional)"
                  ></textarea>
               </div>
               <div className="px-5 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button onClick={() => setIsReportModalOpen(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-xs font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={() => { setIsReportModalOpen(false); showToast("Oferta reportada."); }} className="px-4 py-2 bg-red-600 text-white rounded-md text-xs font-semibold hover:bg-red-700 shadow-sm transition-colors">
                     Enviar reporte
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
}
