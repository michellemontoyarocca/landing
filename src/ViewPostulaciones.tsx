import React, { useState } from "react";
import {
  Briefcase,
  Eye,
  Users,
  CheckCircle,
  Search,
  FileText,
  MessageSquare,
  Filter,
  X,
  ChevronDown,
  Calendar,
  Building,
  MessageCircleQuestion,
  AlertCircle,
  Inbox,
  EyeOff,
  Check,
  SendHorizontal,
  ChevronRight,
  ListFilter,
  BarChart,
  Target,
  Lightbulb,
  User
} from "lucide-react";

const postulacionesFinalizadas = [
  { id: 1, cargo: "Practicante de Producto (Tecnología)", empresa: "Alignet", fecha: "28 de May, 2025", visto: false, listo: true, logo: "AL" },
  { id: 2, cargo: "Administrador de Tienda - TALENT WEEK 2025", empresa: "Maria Almenara", fecha: "26 de May, 2025", visto: true, listo: true, logo: "MA" },
  { id: 3, cargo: "Programa de Prácticas para Carreras Administrativas y Negocios - Talent Week USIL 2025", empresa: "Schneider Electric", fecha: "18 de May, 2025", visto: false, listo: false, showHowWasIt: true, logo: "SE" },
  { id: 4, cargo: "Practicante de Control Documentario - Acciona - Talent Week 2025", empresa: "Dirección de Empleabilidad y Alumni", fecha: "16 de May, 2025", visto: false, listo: false, showHowWasIt: true, logo: "US" },
  { id: 5, cargo: "Practicante Canales Digitales Yape", empresa: "Yape", fecha: "16 de May, 2025", visto: false, listo: false, logo: "YA" },
  { id: 6, cargo: "DATA ANALYTICS BOOTCAMP 2025 - TALENT WEEK USIL 2025", empresa: "Ernst & Young S.R.L.", fecha: "16 de May, 2025", visto: false, listo: false, logo: "EY" },
  { id: 7, cargo: "Programa Trainee – Practicante Profesional - Talent Week USIL 2025", empresa: "KOMATSU MITSUI MAQUINARIAS PERÚ", fecha: "16 de May, 2025", visto: true, listo: false, logo: "KM" },
  { id: 8, cargo: "Practicante Comercial - Lima", empresa: "Qhapaq Gourmet", fecha: "16 de May, 2025", visto: true, listo: false, logo: "QG" },
];

const invitacionesRecibidas = [
  {
    id: 1,
    empresa: "Interbank",
    cargo: "Analista de Datos",
    fecha: "20 de May, 2026",
    mensaje: "Hola Andrea, hemos revisado tu perfil y creemos que eres un gran candidato para esta posición. Te invitamos a postular.",
    tipo: "Oferta laboral",
    estado: "Nueva",
    logo: "IB"
  },
  {
    id: 2,
    empresa: "Alicorp",
    cargo: "Practicante de Marketing",
    fecha: "18 de May, 2026",
    mensaje: "Buscamos talento fresco para nuestro equipo de marcas. Nos encantaría verte en el proceso.",
    tipo: "Práctica",
    estado: "Vista",
    logo: "AL"
  },
  {
    id: 3,
    empresa: "BCP",
    cargo: "Reunión de Networking Alumni",
    fecha: "15 de May, 2026",
    mensaje: "Te invitamos a una reunión exclusiva para conocer sobre nuevas oportunidades en nuestra área de innovación.",
    tipo: "Networking",
    estado: "Aceptada",
    logo: "BC"
  }
];

export function ViewPostulaciones({ currentTab = "postulaciones", setCurrentTab }: { currentTab?: string, setCurrentTab?: (tab: string) => void }) {
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isFollowUpModalOpen, setIsFollowUpModalOpen] = useState(false);
  const [selectedPostulacion, setSelectedPostulacion] = useState<any>(null);
  
  const [isInvitacionDetailOpen, setIsInvitacionDetailOpen] = useState(false);
  const [isInvitacionRejectOpen, setIsInvitacionRejectOpen] = useState(false);
  const [selectedInvitacion, setSelectedInvitacion] = useState<any>(null);

  const [selectedYear, setSelectedYear] = useState("2026");
  const [selectedMonth, setSelectedMonth] = useState("Todos");

  const openDetail = (p: any) => {
    setSelectedPostulacion(p);
    setIsDetailModalOpen(true);
  };

  const openFollowUp = (p: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedPostulacion(p);
    setIsFollowUpModalOpen(true);
  };

  const openInvitacionDetail = (invitacion: any) => {
    setSelectedInvitacion(invitacion);
    setIsInvitacionDetailOpen(true);
  };

  const openInvitacionReject = (invitacion: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedInvitacion(invitacion);
    setIsInvitacionRejectOpen(true);
  };

  const handleTabClick = (tab: string) => {
    if (setCurrentTab) {
      setCurrentTab(tab);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-10">
      {/* 1. Encabezado principal */}
      <div className="mb-8">
        {currentTab === "invitaciones" ? (
          <>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Invitaciones a Postular</h1>
            <p className="text-gray-500 mb-6">Empresas que te han invitado a postular a sus ofertas laborales</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="bg-[#11216a] px-5 py-4 rounded-xl border border-blue-800 shadow-sm flex items-center justify-between text-white">
                 <div>
                    <span className="text-3xl font-extrabold text-[#00A3E0]">0</span>
                    <span className="block text-xs font-semibold text-blue-100 uppercase tracking-widest mt-1">Invitaciones</span>
                 </div>
                 <Inbox className="w-8 h-8 text-[#00A3E0]/70" />
               </div>
            </div>
          </>
        ) : currentTab === "actividad" ? (
          <>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Mi Actividad</h1>
            <p className="text-gray-500 mb-6">Aquí se resume tu actividad en Aliados USIL.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="bg-[#11216a] px-5 py-4 rounded-xl border border-blue-800 shadow-sm flex items-center justify-between text-white">
                 <div>
                    <span className="text-3xl font-extrabold text-[#00A3E0]">0</span>
                    <span className="block text-xs font-semibold text-blue-100 uppercase tracking-widest mt-1">Postulaciones</span>
                 </div>
                 <FileText className="w-8 h-8 text-[#00A3E0]/70" />
               </div>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Mis Postulaciones</h1>
            <p className="text-gray-500 mb-6">Gestiona tus postulaciones activas y revisa el historial de procesos finalizados.</p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#11216a] px-5 py-4 rounded-xl border border-blue-800 shadow-sm flex items-center justify-between text-white">
                <div>
                  <span className="text-3xl font-extrabold text-[#00A3E0]">0</span>
                  <span className="block text-xs font-semibold text-blue-100 uppercase tracking-widest mt-1">Activas</span>
                </div>
                <Briefcase className="w-8 h-8 text-[#00A3E0]/70" />
              </div>
              <div className="bg-white px-5 py-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-3xl font-extrabold text-gray-800">0</span>
                  <span className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mt-1">Vistas</span>
                </div>
                <Eye className="w-8 h-8 text-gray-300" />
              </div>
              <div className="bg-white px-5 py-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-3xl font-extrabold text-gray-800">0</span>
                  <span className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mt-1">Entrevistas</span>
                </div>
                <Users className="w-8 h-8 text-gray-300" />
              </div>
              <div className="bg-white px-5 py-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-3xl font-extrabold text-gray-800">14</span>
                  <span className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mt-1">Finalizadas</span>
                </div>
                <CheckCircle className="w-8 h-8 text-gray-300" />
              </div>
            </div>
          </>
        )}
      </div>

      {/* 2. Navegación interna por tabs */}
      <div className="border-b border-gray-200 mb-6 overflow-x-auto no-scrollbar">
        <div className="flex space-x-8 min-w-max px-1">
          <button
            onClick={() => handleTabClick("postulaciones")}
            className={`flex items-center gap-2 py-3 text-sm font-semibold border-b-2 transition-colors ${
              currentTab === "postulaciones"
                ? "border-[#11216a] text-[#11216a]"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <SendHorizontal className="w-4 h-4" /> Postulaciones
          </button>
          <button
            onClick={() => handleTabClick("invitaciones")}
            className={`flex items-center gap-2 py-3 text-sm font-semibold border-b-2 transition-colors ${
              currentTab === "invitaciones"
                ? "border-[#11216a] text-[#11216a]"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <Inbox className="w-4 h-4" /> Invitaciones
          </button>
          <button
            onClick={() => handleTabClick("actividad")}
            className={`flex items-center gap-2 py-3 text-sm font-semibold border-b-2 transition-colors ${
              currentTab === "actividad"
                ? "border-[#11216a] text-[#11216a]"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <ListFilter className="w-4 h-4" /> Actividad
          </button>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        
        {/* ========================================== */}
        {/* COLUMNA PRINCIPAL (70%)                    */}
        {/* ========================================== */}
        <div className="xl:w-2/3 space-y-8">
          
          {currentTab === "postulaciones" && (
            <div className="animate-in fade-in duration-300 space-y-8">
              
              {/* 3. Selección Procesos Activos (Estado vacío) */}
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  Procesos Activos
                  <span className="bg-[#11216a] text-white px-2 py-0.5 rounded-md text-xs font-bold shadow-sm">0</span>
                </h2>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-10 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                     <FileText className="w-8 h-8 text-gray-300" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">No tiene postulaciones activas</h3>
                  <p className="text-sm text-gray-500 max-w-sm mb-6">
                    Mire nuestro directorio de ofertas y encuentre oportunidades que se ajusten a su perfil.
                  </p>
                  <button className="bg-[#11216a] text-white px-6 py-2.5 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors flex items-center gap-2 shadow-sm">
                    <Search className="w-4 h-4" /> Buscar ofertas
                  </button>
                </div>
              </div>

              {/* 4. Selección Procesos Finalizados */}
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  Procesos Finalizados
                  <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded-md text-xs font-bold border border-gray-300">14</span>
                </h2>
                
                {/* 6. Filtros y Búsqueda */}
                <div className="bg-white rounded-t-xl border border-gray-200 border-b-0 p-4">
                  <div className="flex flex-col md:flex-row gap-3">
                     <div className="relative flex-1">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                       <input type="text" placeholder="Buscar por cargo o empresa..." className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] transition-all" />
                     </div>
                     <div className="flex gap-2">
                        <select className="bg-white border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-700 outline-none hover:bg-gray-50 cursor-pointer min-w-[120px]">
                           <option>Todos los estados</option>
                           <option>Visto</option>
                           <option>No visto</option>
                        </select>
                        <select className="bg-white border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-700 outline-none hover:bg-gray-50 cursor-pointer min-w-[110px]">
                           <option>Finalizado</option>
                           <option>Activo</option>
                        </select>
                     </div>
                  </div>
                </div>

                {/* Lista de postulaciones finalizadas */}
                <div className="bg-white border border-gray-200 rounded-b-xl overflow-hidden divide-y divide-gray-100">
                   {postulacionesFinalizadas.map((p, index) => (
                      <div 
                        key={p.id} 
                        className="p-4 hover:bg-gray-50 transition-colors flex flex-col md:flex-row gap-4 items-start md:items-center cursor-pointer group"
                        onClick={() => openDetail(p)}
                      >
                         <div className="w-12 h-12 bg-[#f8fafd] border border-blue-100 rounded-lg flex items-center justify-center text-sm font-bold text-[#11216a] shrink-0">
                           {p.logo}
                         </div>
                         <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-gray-900 text-sm group-hover:text-[#11216a] transition-colors line-clamp-1">{p.cargo}</h4>
                            <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1 mb-2">
                               <Building className="w-3.5 h-3.5" /> <span className="truncate">{p.empresa}</span>
                               <span className="text-gray-300 mx-1">•</span>
                               <Calendar className="w-3.5 h-3.5" /> <span className="whitespace-nowrap">{p.fecha}</span>
                            </div>
                            <div className="flex flex-wrap gap-2 items-center">
                               {p.visto ? (
                                  <span className="flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 rounded text-[10px] font-bold uppercase tracking-wider">
                                     <Eye className="w-3 h-3" /> Visto
                                  </span>
                               ) : (
                                  <span className="flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-600 border border-red-200 rounded text-[10px] font-bold uppercase tracking-wider">
                                     <EyeOff className="w-3 h-3" /> No visto
                                  </span>
                               )}
                               
                               {p.listo && (
                                  <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-[#11216a] border border-blue-200 rounded text-[10px] font-bold uppercase tracking-wider">
                                     <Check className="w-3 h-3" /> Listo
                                  </span>
                               )}

                               <span className="flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 border border-gray-200 rounded text-[10px] font-bold uppercase tracking-wider">
                                  Finalizada
                               </span>
                            </div>
                         </div>
                         <div className="flex w-full md:w-auto items-center gap-2 mt-2 md:mt-0 justify-end md:justify-start">
                             {p.showHowWasIt && (
                               <button 
                                  onClick={(e) => openFollowUp(p, e)}
                                  className="text-xs bg-white border border-[#11216a] text-[#11216a] px-3 py-1.5 rounded-md font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap"
                               >
                                  ¿Cómo te ha ido?
                               </button>
                             )}
                             <button className="flex-shrink-0 w-8 h-8 rounded-md border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors tooltip-trigger" title="Respuestas al empleador">
                                <MessageSquare className="w-4 h-4" />
                             </button>
                         </div>
                      </div>
                   ))}
                </div>
              </div>
            </div>
          )}

          {currentTab === "invitaciones" && (
            <div className="animate-in fade-in duration-300 space-y-8">
              
              {/* Filtros de invitaciones */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex flex-col md:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="text" placeholder="Buscar por empresa u oferta..." className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] transition-all" />
                    </div>
                    <div className="flex flex-wrap gap-2 md:flex-nowrap">
                        <select className="bg-white border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-700 outline-none hover:bg-gray-50 cursor-pointer w-full md:w-auto">
                            <option>Todas</option>
                            <option>Nueva</option>
                            <option>Vista</option>
                            <option>Aceptada</option>
                            <option>Rechazada</option>
                            <option>Vencida</option>
                        </select>
                        <select className="bg-white border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-700 outline-none hover:bg-gray-50 cursor-pointer w-full md:w-auto">
                            <option>Todos los tipos</option>
                            <option>Oferta laboral</option>
                            <option>Práctica</option>
                            <option>Entrevista</option>
                            <option>Networking</option>
                        </select>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 bg-white rounded-md text-sm font-medium hover:bg-gray-50 shadow-sm whitespace-nowrap w-full md:w-auto">
                          Limpiar filtros
                        </button>
                    </div>
                </div>
              </div>

              {/* Card principal de invitaciones recibidas - Estado Vacío Original */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <h3 className="bg-gray-50 border-b border-gray-100 px-5 py-4 text-sm font-bold text-gray-900 flex items-center gap-2">
                    <Inbox className="w-4 h-4 text-[#11216a]" /> Invitaciones Recibidas
                </h3>
                <div className="p-10 flex flex-col items-center justify-center text-center">
                   <Inbox className="w-16 h-16 text-gray-200 mb-4" />
                   <h3 className="font-bold text-gray-900 mb-2">No tiene invitaciones de empresas en este momento</h3>
                   <p className="text-sm text-gray-500 max-w-sm mb-6">
                     Actualiza tu perfil y manténte activo para recibir invitaciones en el futuro.
                   </p>
                   <button className="bg-[#11216a] text-white px-6 py-2.5 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors flex items-center gap-2 shadow-sm">
                     <Search className="w-4 h-4" /> Explorar ofertas
                   </button>
                </div>
              </div>

              {/* Vista con invitaciones simuladas para prototipo */}
              <div className="pt-4 border-t border-gray-200 border-dashed">
                 <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                   <Eye className="w-4 h-4" /> Vista simulada con invitaciones
                 </h4>
                 <div className="space-y-4">
                     {invitacionesRecibidas.map((inv) => (
                       <div key={inv.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:border-[#11216a]/30 transition-colors cursor-pointer" onClick={() => openInvitacionDetail(inv)}>
                          <div className="flex flex-col md:flex-row md:items-start gap-4">
                             <div className="w-14 h-14 bg-[#f8fafd] border border-blue-100 rounded-lg flex items-center justify-center text-lg font-bold text-[#11216a] shrink-0">
                               {inv.logo}
                             </div>
                             <div className="flex-1 min-w-0">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-1">
                                   <h4 className="font-bold text-gray-900 text-base">{inv.empresa}</h4>
                                   <div className="flex items-center gap-2">
                                      {inv.estado === "Nueva" && <span className="bg-blue-100 text-[#11216a] px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Nueva</span>}
                                      {inv.estado === "Vista" && <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Vista</span>}
                                      {inv.estado === "Aceptada" && <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Aceptada</span>}
                                      <span className="text-xs text-gray-500 font-medium whitespace-nowrap"><Calendar className="w-3.5 h-3.5 inline mr-1" />{inv.fecha}</span>
                                   </div>
                                </div>
                                <div className="text-sm font-semibold text-[#11216a] mb-2">{inv.cargo}</div>
                                <p className="text-sm text-gray-600 line-clamp-2 md:line-clamp-1 mb-3">{inv.mensaje}</p>
                                
                                <div className="flex flex-wrap items-center gap-2">
                                   {inv.tipo === "Oferta laboral" && <span className="bg-[#11216a]/10 text-[#11216a] px-2.5 py-1 rounded-md text-[11px] font-bold">Oferta laboral</span>}
                                   {inv.tipo === "Práctica" && <span className="bg-[#00A3E0]/10 text-[#00A3E0] px-2.5 py-1 rounded-md text-[11px] font-bold">Práctica</span>}
                                   {inv.tipo === "Networking" && <span className="bg-purple-100 text-purple-700 px-2.5 py-1 rounded-md text-[11px] font-bold">Networking</span>}
                                </div>
                             </div>
                             <div className="flex md:flex-col gap-2 shrink-0 md:pl-4 mt-4 md:mt-0 md:border-l md:border-gray-100 justify-end md:justify-center w-full md:w-auto">
                                <button className="w-full md:w-auto px-4 py-1.5 bg-[#11216a] text-white rounded-md text-xs font-semibold hover:bg-opacity-90 transition-colors shadow-sm whitespace-nowrap">
                                  Ver oferta
                                </button>
                                <button onClick={(e) => openInvitacionReject(inv, e)} className="w-full md:w-auto px-4 py-1.5 border border-red-200 text-red-600 bg-white rounded-md text-xs font-semibold hover:bg-red-50 transition-colors shadow-sm whitespace-nowrap">
                                  Rechazar
                                </button>
                             </div>
                          </div>
                       </div>
                     ))}
                 </div>
              </div>
            </div>
          )}

          {currentTab === "actividad" && (
            <div className="animate-in fade-in duration-300 space-y-6">
               {/* 3. Filtros de actividad */}
               <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex flex-col md:flex-row gap-3 items-end">
                   <div className="flex-1 w-full">
                       <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Año</label>
                       <select className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] cursor-pointer" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                          <option value="Todos">Todos</option>
                          <option value="2026">2026</option>
                          <option value="2025">2025</option>
                          <option value="2024">2024</option>
                          <option value="2023">2023</option>
                          <option value="2022">2022</option>
                          <option value="2021">2021</option>
                          <option value="2020">2020</option>
                       </select>
                   </div>
                   <div className="flex-1 w-full">
                       <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Mes</label>
                       <select className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] cursor-pointer" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}>
                          <option value="Todos">Todos</option>
                          <option value="Enero">Enero</option>
                          <option value="Febrero">Febrero</option>
                          <option value="Marzo">Marzo</option>
                          <option value="Abril">Abril</option>
                          <option value="Mayo">Mayo</option>
                          <option value="Junio">Junio</option>
                          <option value="Julio">Julio</option>
                          <option value="Agosto">Agosto</option>
                          <option value="Septiembre">Septiembre</option>
                          <option value="Octubre">Octubre</option>
                          <option value="Noviembre">Noviembre</option>
                          <option value="Diciembre">Diciembre</option>
                       </select>
                   </div>
                   <div className="flex gap-2 w-full md:w-auto">
                       <button className="flex-1 md:flex-none px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors">
                          Filtrar
                       </button>
                       <button onClick={() => { setSelectedYear("2026"); setSelectedMonth("Todos"); }} className="flex-1 md:flex-none px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                          Limpiar
                       </button>
                   </div>
               </div>

               {/* 4. Sección "Postulaciones" */}
               <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                   <h3 className="bg-gray-50 border-b border-gray-100 px-5 py-4 text-sm font-bold text-gray-900 flex items-center gap-2">
                       <FileText className="w-4 h-4 text-[#11216a]" /> Postulaciones
                   </h3>
                   <div className="p-10 flex flex-col items-center justify-center text-center">
                       <FileText className="w-16 h-16 text-gray-200 mb-4" />
                       <p className="text-sm font-semibold text-gray-500">Sin postulaciones en el periodo</p>
                   </div>
               </div>

               {/* 5. Sección "Eventos" */}
               <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                   <h3 className="bg-gray-50 border-b border-gray-100 px-5 py-4 text-sm font-bold text-gray-900 flex items-center gap-2">
                       <Calendar className="w-4 h-4 text-[#11216a]" /> Eventos
                   </h3>
                   <div className="p-10 flex flex-col items-center justify-center text-center">
                       <Calendar className="w-16 h-16 text-gray-200 mb-4" />
                       <p className="text-sm font-semibold text-gray-500">Sin eventos en el periodo</p>
                   </div>
               </div>

               {/* 7. Nueva sección sugerida "Actividad reciente" */}
               <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2 mt-2">
                    Actividad reciente
                  </h3>
                  <div className="relative pl-6">
                      <div className="absolute top-0 bottom-0 left-2.5 w-px bg-gray-200"></div>
                      <div className="relative z-10 flex items-start gap-4 mb-4">
                          <div className="w-5 h-5 bg-gray-100 border-2 border-gray-300 rounded-full shrink-0 flex items-center justify-center mt-0.5"></div>
                          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex-1">
                              <h4 className="font-bold text-gray-900 text-sm mb-1">Tu historial de actividad</h4>
                              <p className="text-sm text-gray-500 mb-3">
                                  Cuando postules, asistas a eventos o recibas invitaciones, verás aquí el historial de tus acciones.
                              </p>
                              <button className="text-xs bg-white border border-[#11216a] text-[#11216a] px-3 py-1.5 rounded-md font-semibold hover:bg-gray-50 transition-colors">
                                  Buscar oportunidades
                              </button>
                          </div>
                      </div>
                  </div>
               </div>
            </div>
          )}

        </div>

        {/* ========================================== */}
        {/* COLUMNA LATERAL PERFIL (30%)               */}
        {/* ========================================== */}
        <div className="xl:w-1/3 space-y-4">
          
          {currentTab === "invitaciones" ? (
            <div className="animate-in fade-in duration-300 space-y-4">
               {/* Card de resumen */}
               <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                 <h3 className="bg-gray-50 border-b border-gray-100 px-4 py-3 text-sm font-bold text-gray-900 flex items-center gap-2">
                   <BarChart className="w-4 h-4 text-[#11216a]" /> Resumen de invitaciones
                 </h3>
                 <div className="p-4 space-y-3">
                    <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                      <span className="text-gray-500 font-medium uppercase text-xs tracking-wider">Recibidas en total</span>
                      <span className="font-bold text-gray-900 text-lg">0</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 font-medium flex items-center gap-1.5"><Inbox className="w-3.5 h-3.5 text-blue-500"/> Nuevas</span>
                      <span className="font-bold text-[#11216a] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">0</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 font-medium flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500"/> Aceptadas</span>
                      <span className="font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-gray-200">0</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 font-medium flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5 text-yellow-500"/> Vencidas</span>
                      <span className="font-bold text-yellow-700 bg-yellow-50 px-2 py-0.5 rounded border border-gray-200">0</span>
                    </div>
                 </div>
               </div>

               {/* Card de recomendación */}
               <div className="bg-white rounded-xl shadow-sm border border-[#11216a] overflow-hidden">
                 <div className="p-5">
                   <h4 className="flex items-center gap-2 font-bold text-[#11216a] text-sm mb-2">
                     <Target className="w-4 h-4 text-[#00A3E0]" /> Recomendación
                   </h4>
                   <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                     Mantén tu perfil actualizado para aumentar tus posibilidades de recibir invitaciones directas de empresas reclutadoras.
                   </p>
                   <button className="w-full bg-[#11216a] text-white py-2 rounded-md text-xs font-semibold hover:bg-opacity-90 transition-colors shadow-sm">
                     Actualizar mi perfil
                   </button>
                 </div>
               </div>

               {/* Card de preferencias */}
               <div className="bg-gray-50 rounded-xl shadow-sm border border-gray-200 overflow-hidden p-5">
                 <h4 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-1.5">
                   <Filter className="w-4 h-4 text-[#00A3E0]" /> Mis preferencias de ofertas
                 </h4>
                 <div className="flex gap-2 flex-wrap mb-4">
                    <span className="px-2.5 py-1 bg-white border border-gray-200 text-gray-600 text-[10px] uppercase font-bold tracking-wider rounded-md">Ofertas laborales</span>
                    <span className="px-2.5 py-1 bg-white border border-gray-200 text-gray-600 text-[10px] uppercase font-bold tracking-wider rounded-md">Prácticas pre y pro</span>
                    <span className="px-2.5 py-1 bg-white border border-gray-200 text-gray-600 text-[10px] uppercase font-bold tracking-wider rounded-md border-dashed">Networking y Meetups</span>
                 </div>
                 <button className="w-full text-[#11216a] bg-white border border-gray-300 py-2 rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                   Modificar preferencias
                 </button>
               </div>

               {/* Card Accesos rápidos */}
               <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <h3 className="bg-gray-50 border-b border-gray-100 px-4 py-3 text-sm font-bold text-gray-900 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#11216a]" /> Accesos rápidos
                  </h3>
                  <div className="p-2">
                     <button className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50 rounded-md text-sm text-gray-700 font-medium transition-colors">
                        <Search className="w-4 h-4 text-gray-400" /> Explorar ofertas
                     </button>
                     <button onClick={() => setCurrentTab?.("postulaciones")} className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50 rounded-md text-sm text-gray-700 font-medium transition-colors">
                        <SendHorizontal className="w-4 h-4 text-gray-400" /> Ver mis postulaciones
                     </button>
                     <button onClick={() => setCurrentTab?.("actividad")} className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50 rounded-md text-sm text-gray-700 font-medium transition-colors">
                        <ListFilter className="w-4 h-4 text-gray-400" /> Revisar mi actividad general
                     </button>
                  </div>
               </div>
            </div>
          ) : currentTab === "actividad" ? (
            <>
              {/* Card de perfil */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-5 flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-100 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">Andrea Castro Haro</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mt-0.5">Business / Egresado</p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-1.5 max-w-[80px]">
                        <div className="bg-green-500 h-1.5 rounded-full" style={{ width: "100%" }}></div>
                      </div>
                      <span className="text-[10px] font-bold text-green-600">100%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card "Resumen del periodo" */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <h3 className="bg-gray-50 border-b border-gray-100 px-4 py-3 text-sm font-bold text-gray-900 flex items-center gap-2">
                  <BarChart className="w-4 h-4 text-[#11216a]" /> Resumen del periodo
                </h3>
                <div className="p-4 space-y-3">
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                    <span className="text-gray-500 text-xs uppercase tracking-wider">Periodo</span>
                    <span className="font-bold text-gray-900">{selectedMonth} {selectedYear}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-medium">Postulaciones</span>
                    <span className="font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">0</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-medium">Eventos</span>
                    <span className="font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">0</span>
                  </div>
                </div>
              </div>

              {/* 6. Nueva sección sugerida “Resumen de actividad” */}
              <div className="bg-gray-50 rounded-xl shadow-sm border border-[#11216a]/20 overflow-hidden p-4 text-center">
                 <h4 className="text-xs font-bold text-[#11216a] uppercase tracking-wide mb-2">Totales Históricos</h4>
                 <div className="flex justify-center gap-3 text-sm mb-2">
                    <div className="bg-white p-2 border border-gray-200 rounded text-center w-full shadow-sm flex flex-col items-center">
                       <span className="block font-bold text-gray-900 text-lg">0</span>
                       <span className="text-[10px] text-gray-500 font-semibold uppercase">Postul.</span>
                    </div>
                    <div className="bg-white p-2 border border-gray-200 rounded text-center w-full shadow-sm flex flex-col items-center">
                       <span className="block font-bold text-gray-900 text-lg">0</span>
                       <span className="text-[10px] text-gray-500 font-semibold uppercase">Eventos</span>
                    </div>
                    <div className="bg-white p-2 border border-gray-200 rounded text-center w-full shadow-sm flex flex-col items-center">
                       <span className="block font-bold text-gray-900 text-lg">0</span>
                       <span className="text-[10px] text-gray-500 font-semibold uppercase">Invit.</span>
                    </div>
                 </div>
                 <p className="text-[10px] text-gray-500 mt-2">Última: <span className="font-medium text-gray-700">Sin actividad reciente</span></p>
              </div>

              {/* Card Sugerencia */}
              <div className="bg-white rounded-xl shadow-sm border border-[#11216a] overflow-hidden">
                 <div className="p-5">
                   <h4 className="flex items-center gap-2 font-bold text-[#11216a] text-sm mb-2">
                     <Target className="w-4 h-4 text-[#00A3E0]" /> Sugerencia
                   </h4>
                   <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                     Participa en eventos y postula a oportunidades para construir tu historial de actividad.
                   </p>
                   <button className="w-full bg-[#11216a] text-white py-2 rounded-md text-xs font-semibold hover:bg-opacity-90 transition-colors shadow-sm">
                     Ver ofertas
                   </button>
                 </div>
              </div>

              {/* Card Accesos rápidos */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                 <h3 className="bg-gray-50 border-b border-gray-100 px-4 py-3 text-sm font-bold text-gray-900 flex items-center gap-2">
                   <CheckCircle className="w-4 h-4 text-[#11216a]" /> Accesos rápidos
                 </h3>
                 <div className="p-2">
                    <button className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50 rounded-md text-sm text-gray-700 font-medium transition-colors">
                       <Search className="w-4 h-4 text-gray-400" /> Buscar ofertas
                    </button>
                    <button className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50 rounded-md text-sm text-gray-700 font-medium transition-colors">
                       <Calendar className="w-4 h-4 text-gray-400" /> Ver eventos
                    </button>
                    <button className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50 rounded-md text-sm text-gray-700 font-medium transition-colors">
                       <Inbox className="w-4 h-4 text-gray-400" /> Revisar invitaciones
                    </button>
                 </div>
              </div>
            </>
          ) : (
            <>
              {/* Card Resumen */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <h3 className="bg-gray-50 border-b border-gray-100 px-4 py-3 text-sm font-bold text-gray-900 flex items-center gap-2">
                  <BarChart className="w-4 h-4 text-[#11216a]" /> Resumen de postulaciones
                </h3>
                <div className="p-4 space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-medium">Activas</span>
                    <span className="font-bold text-[#11216a] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">0</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-medium">Finalizadas</span>
                    <span className="font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">14</span>
                  </div>
                  <div className="pt-3 border-t border-gray-100 mt-2 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-gray-500 flex items-center gap-1.5"><Eye className="w-3.5 h-3.5 text-green-500" /> Vistas por empresa</span>
                       <span className="font-bold text-gray-900">3</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-gray-500 flex items-center gap-1.5"><EyeOff className="w-3.5 h-3.5 text-red-400" /> Aún no vistas</span>
                       <span className="font-bold text-gray-900">11</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Recomendación */}
              <div className="bg-white rounded-xl shadow-sm border border-[#11216a] overflow-hidden">
                 <div className="p-5">
                   <h4 className="flex items-center gap-2 font-bold text-[#11216a] text-sm mb-2">
                     <Target className="w-4 h-4 text-[#00A3E0]" /> Recomendación
                   </h4>
                   <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                     Actualiza el estado de tus procesos finalizados para mejorar el seguimiento de empleabilidad y recibir mejores ofertas.
                   </p>
                   <button className="w-full bg-[#11216a] text-white py-2 rounded-md text-xs font-semibold hover:bg-opacity-90 transition-colors shadow-sm">
                     Actualizar seguimiento
                   </button>
                 </div>
              </div>

              {/* Card Oportunidades */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                 <div className="p-5 text-center">
                   <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-[#11216a] mx-auto mb-3">
                     <Briefcase className="w-5 h-5" />
                   </div>
                   <h4 className="font-bold text-gray-900 text-sm mb-1">Cero postulaciones activas</h4>
                   <p className="text-xs text-gray-500 mb-4">Es un buen momento para buscar nuevas oportunidades laborales.</p>
                   <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                     Buscar nuevas ofertas
                   </button>
                 </div>
              </div>

              {/* Card Tips */}
              <div className="bg-gray-50 rounded-xl shadow-sm border border-gray-200 overflow-hidden p-5">
                 <h4 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-1.5">
                   <Lightbulb className="w-4 h-4 text-[#00A3E0]" /> Tips para tu perfil
                 </h4>
                 <ul className="space-y-2.5">
                   <li className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" /> Revisa tus postulaciones semanalmente
                   </li>
                   <li className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" /> Registra si te contactaron desde la opción "¿Cómo te ha ido?"
                   </li>
                   <li className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" /> Actualiza tu CV antes de volver a postular a una oferta nueva
                   </li>
                 </ul>
              </div>
            </>
          )}

        </div>
      </div>

      {/* 7. Modal de detalle de postulación */}
      {isDetailModalOpen && selectedPostulacion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-start bg-gray-50">
                 <div className="flex gap-3">
                   <div className="w-12 h-12 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-sm font-bold text-[#11216a] shrink-0 mt-1">
                     {selectedPostulacion.logo}
                   </div>
                   <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight">{selectedPostulacion.cargo}</h3>
                      <p className="text-sm text-gray-500">{selectedPostulacion.empresa}</p>
                   </div>
                 </div>
                 <button onClick={() => setIsDetailModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 bg-white border border-gray-200 rounded-md">
                   <X className="w-4 h-4" />
                 </button>
              </div>
              
              <div className="p-6 space-y-4">
                 <div className="flex flex-wrap gap-4 text-sm font-medium">
                    <div className="flex flex-col gap-1">
                       <span className="text-gray-500 text-xs uppercase tracking-wider">Fecha postulación</span>
                       <span className="text-gray-900 flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-gray-400"/> {selectedPostulacion.fecha}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                       <span className="text-gray-500 text-xs uppercase tracking-wider">Estado Visualización</span>
                       {selectedPostulacion.visto ? (
                          <span className="text-green-700 flex items-center gap-1"><Eye className="w-3.5 h-3.5"/> Visto por la empresa</span>
                       ) : (
                          <span className="text-red-600 flex items-center gap-1"><EyeOff className="w-3.5 h-3.5"/> Aún no lo han visto</span>
                       )}
                    </div>
                 </div>

                 <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
                    <h4 className="font-bold text-[#11216a] text-sm mb-1">Estado del proceso</h4>
                    <p className="text-sm text-blue-900">Este proceso se encuentra <strong>Finalizado</strong> en el portal.</p>
                 </div>

                 <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-2">Tus respuestas en la postulación</h4>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                       <div className="flex gap-3 mb-3">
                          <MessageSquare className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                          <div>
                             <p className="text-xs font-semibold text-gray-900 mb-1">Pregunta 1: ¿Por qué te interesa esta vacante?</p>
                             <p className="text-xs text-gray-600">Por que va muy acorde a mis intereses y formación profesional, creo que puedo aportar mucho valor...</p>
                          </div>
                       </div>
                       <div className="flex gap-3">
                          <MessageSquare className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                          <div>
                             <p className="text-xs font-semibold text-gray-900 mb-1">Pregunta 2: ¿Cuáles son tus pretensiones salariales?</p>
                             <p className="text-xs text-gray-600">Acorde al mercado para practicante pre-profesional.</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
              
              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-2">
                 <button onClick={() => setIsDetailModalOpen(false)} className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 shadow-sm">
                    Cerrar
                 </button>
                 <button className="px-4 py-2 border border-[#11216a] text-[#11216a] bg-white rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm">
                    Ver oferta
                 </button>
                 {selectedPostulacion.showHowWasIt && (
                    <button onClick={(e) => { setIsDetailModalOpen(false); openFollowUp(selectedPostulacion, e); }} className="px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm">
                       Registrar seguimiento
                    </button>
                 )}
              </div>
           </div>
        </div>
      )}

      {/* 8. Modal "¿Cómo te ha ido?" */}
      {isFollowUpModalOpen && selectedPostulacion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto overflow-hidden animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-[#f8fafd]">
                 <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <MessageCircleQuestion className="w-5 h-5 text-[#00A3E0]" /> ¿Cómo te ha ido?
                 </h3>
                 <button onClick={() => setIsFollowUpModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-white border border-gray-200 rounded-md p-1">
                   <X className="w-4 h-4" />
                 </button>
              </div>
              
              <div className="p-6">
                 <p className="text-sm text-gray-600 mb-1">Proceso:</p>
                 <h4 className="font-bold text-gray-900 text-sm mb-4 line-clamp-2">{selectedPostulacion.cargo} en {selectedPostulacion.empresa}</h4>
                 
                 <label className="block text-sm font-semibold text-gray-900 mb-2">Cuéntanos cómo te fue en este proceso:</label>
                 <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#11216a] outline-none cursor-pointer mb-4">
                    <option value="" disabled selected>Selecciona una opción...</option>
                    <option value="no_contact">Aún no me contactan</option>
                    <option value="contact">Me contactaron</option>
                    <option value="interview">Tuve entrevista</option>
                    <option value="selected">Fui seleccionado/a</option>
                    <option value="not_selected">No fui seleccionado/a</option>
                    <option value="decline">Decidí no continuar</option>
                 </select>

                 <label className="block text-sm font-semibold text-gray-900 mb-2">Comentarios (Opcional):</label>
                 <textarea 
                    className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-[#11216a] outline-none min-h-[80px]"
                    placeholder="Nos ayuda a mejorar y conocer más de tu experiencia..."
                 ></textarea>
              </div>
              
              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-2">
                 <button onClick={() => setIsFollowUpModalOpen(false)} className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 shadow-sm">
                    Cancelar
                 </button>
                 <button onClick={() => setIsFollowUpModalOpen(false)} className="px-5 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm flex items-center gap-2">
                    <Check className="w-4 h-4" /> Guardar seguimiento
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Modal detalle invitación */}
      {isInvitacionDetailOpen && selectedInvitacion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-start bg-gray-50">
                 <div className="flex gap-3">
                   <div className="w-12 h-12 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-sm font-bold text-[#11216a] shrink-0 mt-1">
                     {selectedInvitacion.logo}
                   </div>
                   <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight">{selectedInvitacion.cargo}</h3>
                      <p className="text-sm text-gray-500">{selectedInvitacion.empresa} • {selectedInvitacion.fecha}</p>
                   </div>
                 </div>
                 <button onClick={() => setIsInvitacionDetailOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 bg-white border border-gray-200 rounded-md shadow-sm transition-colors">
                   <X className="w-4 h-4" />
                 </button>
              </div>
              
              <div className="p-6 space-y-5">
                 <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
                    <h4 className="font-bold text-[#11216a] text-sm mb-1">Mensaje de {selectedInvitacion.empresa}</h4>
                    <p className="text-sm text-blue-900">{selectedInvitacion.mensaje}</p>
                 </div>

                 <div className="grid grid-cols-2 gap-4 text-sm bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div>
                        <span className="block text-gray-500 text-xs font-semibold uppercase mb-1">Modalidad</span>
                        <span className="text-gray-900 font-medium">Híbrido</span>
                    </div>
                    <div>
                        <span className="block text-gray-500 text-xs font-semibold uppercase mb-1">Ubicación</span>
                        <span className="text-gray-900 font-medium">Lima, Perú</span>
                    </div>
                    <div>
                        <span className="block text-gray-500 text-xs font-semibold uppercase mb-1">Requisitos</span>
                        <span className="text-gray-900 font-medium line-clamp-1">Egresado O Estudiante</span>
                    </div>
                    <div>
                        <span className="block text-gray-500 text-xs font-semibold uppercase mb-1">Fecha Límite</span>
                        <span className="text-red-600 font-bold">14 Jun, 2026</span>
                    </div>
                 </div>
              </div>
              
              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex flex-wrap lg:flex-nowrap justify-end gap-2">
                 <button onClick={() => setIsInvitacionDetailOpen(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 shadow-sm order-4 lg:order-1 w-full lg:w-auto transition-colors">
                    Cerrar
                 </button>
                 <button onClick={(e) => { setIsInvitacionDetailOpen(false); openInvitacionReject(selectedInvitacion, e); }} className="px-4 py-2 border border-red-200 text-red-600 bg-white rounded-md text-sm font-semibold hover:bg-red-50 shadow-sm order-3 lg:order-2 w-full lg:w-auto transition-colors">
                    Rechazar
                 </button>
                 <button className="px-4 py-2 border border-[#11216a] text-[#11216a] bg-white rounded-md text-sm font-semibold hover:bg-blue-50 shadow-sm order-2 lg:order-3 w-full lg:w-auto transition-colors">
                    Ver oferta completa
                 </button>
                 <button onClick={() => setIsInvitacionDetailOpen(false)} className="px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm order-1 lg:order-4 w-full lg:w-auto transition-colors">
                    Aceptar invitación
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Modal rechazo de invitación */}
      {isInvitacionRejectOpen && selectedInvitacion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           <div className="bg-white rounded-xl shadow-xl w-full max-w-sm mx-auto overflow-hidden animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
              <div className="p-6">
                 <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                 </div>
                 <h3 className="font-bold text-gray-900 text-lg text-center mb-2">¿Deseas rechazar esta invitación?</h3>
                 <p className="text-sm text-gray-500 text-center mb-6">
                    Al rechazar esta invitación de <span className="font-semibold text-gray-700">{selectedInvitacion.empresa}</span>, no podrás postular a través de este enlace directo.
                 </p>
                 <div className="mb-6">
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Motivo del rechazo (Opcional)</label>
                    <textarea 
                        className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:bg-white focus:ring-1 focus:border-[#11216a] focus:ring-[#11216a] outline-none min-h-[80px] transition-all"
                        placeholder="Dinos por qué no te interesa en este momento..."
                    ></textarea>
                 </div>
                 <div className="flex gap-3">
                    <button onClick={() => setIsInvitacionRejectOpen(false)} className="flex-1 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                       Cancelar
                    </button>
                    <button onClick={() => setIsInvitacionRejectOpen(false)} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md text-sm font-semibold hover:bg-red-700 shadow-sm transition-colors">
                       Confirmar rechazo
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

    </div>
  );
}
