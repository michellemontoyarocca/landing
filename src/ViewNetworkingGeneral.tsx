import React, { useState } from "react";
import {
  Search,
  Users,
  UserPlus,
  Filter,
  X,
  GraduationCap,
  Briefcase,
  MapPin,
  MessageSquare,
  ChevronDown,
  Mail,
  User,
  CheckCircle,
} from "lucide-react";

export function ViewNetworkingGeneral({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [showFilters, setShowFilters] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [activeChip, setActiveChip] = useState("");
  const [hasSearched, setHasSearched] = useState(true);

  // Filtros
  const [filters, setFilters] = useState({
    keyword: "",
    unit: "Todas",
    company: "",
    position: "",
    career: "Todas las carreras",
    postgraduate: "Todos los posgrados",
    interestArea: "Todas las áreas de interés",
    startYear: "",
    endYear: "",
    experienceYears: "",
  });

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleContact = (user: any) => {
    setSelectedUser(user);
    setShowContactModal(true);
    setShowProfileModal(false);
  };

  const handleViewProfile = (user: any) => {
    setSelectedUser(user);
    setShowProfileModal(true);
  };

  const submitContact = () => {
    setShowContactModal(false);
    showToast("Solicitud enviada correctamente.");
  };

  const handleResetFilters = () => {
    setFilters({
      keyword: "",
      unit: "Todas",
      company: "",
      position: "",
      career: "Todas las carreras",
      postgraduate: "Todos los posgrados",
      interestArea: "Todas las áreas de interés",
      startYear: "",
      endYear: "",
      experienceYears: "",
    });
    setActiveChip("");
  };

  const contacts = [
    {
      id: 1,
      name: "Eliana Lorena Adrianzen Ordinola",
      career: "International Business",
      status: "Graduado",
      experience: "3 años de experiencia",
      company: "Multinacional Logística",
      position: "Especialista en Comercio",
      interests: ["Negocios Internacionales", "Tecnología"],
      initials: "EA",
      color: "bg-blue-100 text-blue-700",
    },
    {
      id: 2,
      name: "Carlos Alberto Quispe Condori",
      career: "Ingeniería Industrial",
      status: "Graduado",
      experience: "5 años de experiencia",
      company: "Consultora Industrial SA",
      position: "Jefe de Producción",
      interests: ["Operaciones", "Mejora Continua"],
      initials: "CQ",
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      id: 3,
      name: "KARLA HARUMY MARCELA CAPUÑAY WISA",
      career: "Ingeniería Empresarial",
      status: "Graduado",
      experience: "Sin experiencia",
      company: "",
      position: "",
      interests: ["Gestión Comercial", "Innovación"],
      initials: "KC",
      color: "bg-purple-100 text-purple-700",
    },
    {
      id: 4,
      name: "Javier Kanashiro Flores",
      career: "Administración de Empresas",
      status: "Graduado",
      experience: "2 años de experiencia",
      company: "Banco Nacional",
      position: "Analista Financiero",
      interests: ["Finanzas", "Proyectos"],
      initials: "JK",
      color: "bg-cyan-100 text-cyan-700",
    },
    {
      id: 5,
      name: "Valeria Mendoza Rojas",
      career: "Marketing",
      status: "Graduado",
      experience: "1 año de experiencia",
      company: "Agencia Creativa",
      position: "Asistente de Marketing",
      interests: ["Marketing Digital", "Publicidad"],
      initials: "VM",
      color: "bg-pink-100 text-pink-700",
    },
    {
      id: 6,
      name: "Diego Salazar Torres",
      career: "Ingeniería de Sistemas",
      status: "Graduado",
      experience: "4 años de experiencia",
      company: "Tech Solutions Inc",
      position: "Software Developer",
      interests: ["Tecnología e Innovación", "Desarrollo Cloud"],
      initials: "DS",
      color: "bg-amber-100 text-amber-700",
    },
    {
      id: 7,
      name: "Mariana López Vega",
      career: "Comunicaciones",
      status: "Graduado",
      experience: "3 años de experiencia",
      company: "Medios del Perú",
      position: "Coordinadora de Medios",
      interests: ["Marketing digital", "Relaciones Públicas"],
      initials: "ML",
      color: "bg-indigo-100 text-indigo-700",
    },
    {
      id: 8,
      name: "Rodrigo Fernández Campos",
      career: "Administración",
      status: "Graduado",
      experience: "6 años de experiencia",
      company: "Startup Andina",
      position: "Founder & CEO",
      interests: ["Emprendimiento", "Ventas B2B"],
      initials: "RF",
      color: "bg-rose-100 text-rose-700",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto pb-10 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 z-50 animate-in slide-in-from-bottom-5">
          <CheckCircle className="w-5 h-5 hidden md:block" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-[#11216a] flex items-center gap-3">
            <Users className="w-7 h-7" /> Networking
          </h1>
          <p className="text-gray-600 mt-2 text-sm lg:text-base">
            Espacio para que la comunidad se conecte entre sí y pueda interactuar.
          </p>
        </div>
        <button 
          onClick={() => onNavigate?.("networking_personal")}
          className="bg-white border border-gray-200 text-[#11216a] px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors shadow-sm shrink-0 flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" /> Mi Networking
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Móvil Toggle */}
        <button
          className="lg:hidden w-full bg-white border border-gray-200 text-gray-700 font-bold py-3 px-4 rounded-xl flex justify-between items-center shadow-sm"
          onClick={() => setShowFilters(!showFilters)}
        >
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            Mostrar filtros
          </div>
          {showFilters ? <ChevronDown className="w-5 h-5 rotate-180 transition-transform" /> : <ChevronDown className="w-5 h-5 transition-transform" />}
        </button>

        {/* Panel izquierdo: Filtros */}
        <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-1/4 shrink-0`}>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sticky top-24">
            <h2 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2">
              <Search className="w-5 h-5 text-cyan-600" /> Buscar Contactos
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Palabras claves</label>
                <input
                  type="text"
                  placeholder="Nombre, apellido o palabras claves"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]"
                  value={filters.keyword}
                  onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Unidad</label>
                <select 
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700"
                  value={filters.unit}
                  onChange={(e) => setFilters({ ...filters, unit: e.target.value })}
                >
                  <option>Todas</option>
                  <option>Ciencias Empresariales</option>
                  <option>Ingeniería</option>
                  <option>Arquitectura</option>
                  <option>Administración Hotelera, Turismo y Gastronomía</option>
                  <option>Educación</option>
                  <option>Artes y Humanidades</option>
                  <option>Comunicación</option>
                  <option>Ciencias de la Salud</option>
                  <option>Derecho</option>
                  <option>Instituto de Emprendedores USIL</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Empresa</label>
                <input
                  type="text"
                  placeholder="Nombre de la empresa"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]"
                  value={filters.company}
                  onChange={(e) => setFilters({ ...filters, company: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Cargo</label>
                <input
                  type="text"
                  placeholder="Nombre del cargo"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]"
                  value={filters.position}
                  onChange={(e) => setFilters({ ...filters, position: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Carrera</label>
                <select 
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700"
                  value={filters.career}
                  onChange={(e) => setFilters({ ...filters, career: e.target.value })}
                >
                  <option>Todas las carreras</option>
                  <option>Administración de Empresas</option>
                  <option>Ingeniería Industrial</option>
                  <option>Ingeniería Empresarial</option>
                  <option>International Business</option>
                  <option>Administración</option>
                  <option>Marketing</option>
                  <option>Ingeniería de Sistemas</option>
                  <option>Comunicaciones</option>
                  <option>Derecho</option>
                  <option>Arquitectura</option>
                  <option>Gastronomía</option>
                  <option>Psicología</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Posgrados</label>
                <select 
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700"
                  value={filters.postgraduate}
                  onChange={(e) => setFilters({ ...filters, postgraduate: e.target.value })}
                >
                  <option>Todos los posgrados</option>
                  <option>Maestría en Administración de Negocios</option>
                  <option>Maestría en Gestión Pública</option>
                  <option>Maestría en Dirección de Marketing</option>
                  <option>Doctorado en Administración</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Área de interés</label>
                <select 
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700"
                  value={filters.interestArea}
                  onChange={(e) => setFilters({ ...filters, interestArea: e.target.value })}
                >
                  <option>Todas las áreas de interés</option>
                  <option>Emprendimiento</option>
                  <option>Idiomas</option>
                  <option>Tecnología e Innovación</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Año de inicio</label>
                  <input
                    type="number"
                    placeholder="YYYY"
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]"
                    value={filters.startYear}
                    onChange={(e) => setFilters({ ...filters, startYear: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Año de egreso</label>
                  <input
                    type="number"
                    placeholder="YYYY"
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]"
                    value={filters.endYear}
                    onChange={(e) => setFilters({ ...filters, endYear: e.target.value })}
                  />
                </div>
              </div>

              <div>
                 <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">Años de experiencia</label>
                 <select 
                   className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700"
                   value={filters.experienceYears}
                   onChange={(e) => setFilters({ ...filters, experienceYears: e.target.value })}
                 >
                   <option></option>
                   <option>Sin experiencia</option>
                   <option>1 a 3 años</option>
                   <option>3 a 5 años</option>
                   <option>Más de 5 años</option>
                 </select>
              </div>

              <div className="pt-4 border-t border-gray-100 space-y-3">
                 <button className="w-full bg-[#11216a] text-white py-2.5 rounded-lg text-sm font-bold shadow-sm hover:bg-opacity-90 transition-colors">
                    Buscar
                 </button>
                 <button 
                  onClick={handleResetFilters}
                  className="w-full bg-white text-gray-600 border border-gray-200 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors"
                >
                    Limpiar filtros
                 </button>
              </div>
            </div>
          </div>
        </div>

        {/* Columna derecha: Grilla de resultados y chips */}
        <div className="w-full lg:w-3/4 flex flex-col space-y-4">
           {/* Chips rápidos */}
           <div className="flex flex-wrap gap-2 mb-2">
              {[
                "Mi carrera",
                "Mi promoción",
                "Tecnología e Innovación",
                "Emprendimiento",
                "Mentores",
                "Egresados recientes",
                "Empresas activas"
              ].map((chip) => (
                 <button 
                   key={chip}
                   onClick={() => setActiveChip(activeChip === chip ? "" : chip)}
                   className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                     activeChip === chip 
                       ? "bg-cyan-50 border-cyan-300 text-cyan-800"
                       : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                   }`}
                 >
                    {chip}
                 </button>
              ))}
           </div>

           {/* Grilla de resultados */}
           {hasSearched && contacts.length > 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
               {contacts.map((user) => (
                 <div key={user.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
                    <div className="p-5 flex-1 relative flex flex-col items-center text-center">
                       <div className="w-full flex justify-between absolute top-4 px-4 items-start left-0 w-full">
                          {user.status === "Graduado" && (
                            <div className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 opacity-80">
                               <CheckCircle className="w-3 h-3" /> Grad.
                            </div>
                          )}
                          <div className="ml-auto"></div>
                       </div>
                       
                       <div 
                         className={`w-20 h-20 rounded-full flex items-center justify-center font-bold text-2xl shadow-sm mb-3 mt-4 cursor-pointer ${user.color}`}
                         onClick={() => handleViewProfile(user)}
                       >
                         {user.initials}
                       </div>
                       
                       <h3 
                         className="font-bold text-gray-900 text-[15px] mb-1 hover:text-[#11216a] cursor-pointer"
                         onClick={() => handleViewProfile(user)}
                       >
                          {user.name}
                       </h3>
                       
                       <div className="flex items-center gap-1.5 text-sm text-gray-600 font-medium mb-3">
                          <GraduationCap className="w-4 h-4 text-cyan-600 opacity-70" />
                          <span className="line-clamp-1">{user.career}</span>
                       </div>

                       <div className="w-full flex-1 flex flex-col gap-2 mt-auto">
                          {user.company && user.position ? (
                            <div className="bg-gray-50 border border-gray-100 rounded-lg p-2.5 text-xs text-left group-hover:bg-cyan-50/30 transition-colors">
                               <p className="font-bold text-gray-800 line-clamp-1">{user.position}</p>
                               <p className="text-gray-500 font-medium line-clamp-1 flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 opacity-60"/> {user.company}</p>
                            </div>
                          ) : (
                            <div className="bg-gray-50 border border-gray-100 rounded-lg p-2.5 text-xs text-left flex justify-center items-center opacity-70">
                               <span className="text-gray-500 italic">{user.experience}</span>
                            </div>
                          )}
                       </div>
                    </div>
                    
                    <div className="p-4 border-t border-gray-100 bg-gray-50/50 mt-auto">
                       <button 
                         onClick={() => handleContact(user)}
                         className="w-full bg-[#11216a] text-white py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2"
                       >
                         <Mail className="w-4 h-4" /> Contactar
                       </button>
                    </div>
                 </div>
               ))}
             </div>
           ) : (
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 flex flex-col items-center justify-center text-center h-96">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
                   <Search className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">No encontramos contactos con estos criterios.</h3>
                <p className="text-gray-500 mb-6 text-sm">Prueba ajustando los filtros o ampliando tu búsqueda.</p>
                <button 
                  onClick={handleResetFilters}
                  className="bg-white border border-[#11216a] text-[#11216a] py-2 px-6 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors"
                >
                   Limpiar filtros
                </button>
             </div>
           )}
        </div>
      </div>

      {/* Modal Contactar */}
      {showContactModal && selectedUser && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0">
                  <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2"><Mail className="w-5 h-5 text-cyan-600" /> Enviar solicitud de contacto</h3>
                  <button onClick={() => setShowContactModal(false)} className="text-gray-400 hover:text-gray-600 p-1.5 rounded-md hover:bg-gray-100 transition-colors border border-transparent">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="p-6 overflow-y-auto">
                  <div className="mb-6 flex gap-4 items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                     <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-sm shrink-0 ${selectedUser.color}`}>
                       {selectedUser.initials}
                     </div>
                     <div>
                        <p className="font-bold text-gray-900 text-sm leading-tight mb-1">{selectedUser.name}</p>
                        <p className="text-xs text-gray-600 font-medium">{selectedUser.career} • {selectedUser.status}</p>
                     </div>
                  </div>

                  <div className="space-y-4">
                     <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">Motivo de contacto *</label>
                        <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700">
                           <option>Networking profesional</option>
                           <option>Mentoría</option>
                           <option>Consulta laboral</option>
                           <option>Interés académico</option>
                           <option>Oportunidad de colaboración</option>
                        </select>
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">Mensaje *</label>
                        <textarea 
                           className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700 min-h-[120px] resize-y"
                           placeholder="Escribe un mensaje breve para presentarte..."
                        ></textarea>
                     </div>
                     <p className="text-xs text-gray-500 flex items-start gap-1.5">
                        <User className="w-4 h-4 shrink-0 mt-0.5" />
                        Al enviar esta solicitud, el usuario recibirá tu mensaje y podrá decidir si acepta conectarse contigo.
                     </p>
                  </div>
               </div>

               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
                  <button onClick={() => setShowContactModal(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-bold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={submitContact} className="px-5 py-2 bg-[#11216a] text-white rounded-lg text-sm font-bold shadow-sm hover:bg-opacity-90 transition-colors flex items-center gap-2">
                     Enviar solicitud
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* Modal Ver Perfil */}
      {showProfileModal && selectedUser && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl mx-auto overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
               <div className="relative h-24 bg-gradient-to-r from-[#11216a] to-cyan-700">
                  <button onClick={() => setShowProfileModal(false)} className="absolute top-4 right-4 text-white hover:text-white/80 p-1 bg-black/20 hover:bg-black/40 rounded-md transition-colors backdrop-blur-sm">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="px-6 pb-6 overflow-y-auto">
                  <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-12 mb-6">
                     <div className={`w-24 h-24 rounded-2xl flex items-center justify-center font-bold text-4xl shadow-md border-4 border-white shrink-0 ${selectedUser.color}`}>
                       {selectedUser.initials}
                     </div>
                     <div className="text-center sm:text-left flex-1 mb-1">
                        <h2 className="font-bold text-gray-900 text-xl lg:text-2xl leading-tight">{selectedUser.name}</h2>
                        <p className="text-cyan-700 font-bold text-sm mt-1">{selectedUser.career}</p>
                     </div>
                  </div>

                  <div className="space-y-6">
                     {/* Info principal */}
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex gap-3">
                           <GraduationCap className="w-5 h-5 text-gray-500 mt-0.5 shrink-0" />
                           <div>
                              <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">Estado académico</p>
                              <p className="font-semibold text-gray-900 text-sm">{selectedUser.status}</p>
                           </div>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex gap-3">
                           <Briefcase className="w-5 h-5 text-gray-500 mt-0.5 shrink-0" />
                           <div>
                              <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">Experiencia</p>
                              <p className="font-semibold text-gray-900 text-sm">{selectedUser.experience}</p>
                           </div>
                        </div>
                     </div>

                     {/* Experiencia */}
                     {selectedUser.company && (
                        <div>
                           <h4 className="text-sm font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">Experiencia actual</h4>
                           <div className="flex gap-3">
                              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0 border border-gray-200">
                                 <Briefcase className="w-5 h-5 text-gray-400" />
                              </div>
                              <div>
                                 <p className="font-bold text-gray-900 text-sm">{selectedUser.position}</p>
                                 <p className="text-sm text-gray-600">{selectedUser.company}</p>
                              </div>
                           </div>
                        </div>
                     )}

                     {/* Áreas de interés */}
                     {selectedUser.interests && selectedUser.interests.length > 0 && (
                        <div>
                           <h4 className="text-sm font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">Áreas de interés</h4>
                           <div className="flex flex-wrap gap-2">
                              {selectedUser.interests.map((interest: string) => (
                                 <span key={interest} className="px-3 py-1 bg-cyan-50 text-cyan-700 text-xs font-bold rounded-md border border-cyan-100">
                                    {interest}
                                 </span>
                              ))}
                           </div>
                        </div>
                     )}
                     
                     <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
                        <Lock className="w-5 h-5 text-blue-500 mt-0.5 shrink-0 hidden sm:block" />
                        <p className="text-xs text-gray-600">Algunos datos del perfil pueden estar ocultos dependiendo de la configuración de privacidad del usuario.</p>
                     </div>
                  </div>
               </div>

               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
                  <button onClick={() => setShowProfileModal(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-bold hover:bg-gray-50 shadow-sm transition-colors">
                     Cerrar
                  </button>
                  <button onClick={() => handleContact(selectedUser)} className="px-5 py-2 bg-[#11216a] text-white rounded-lg text-sm font-bold shadow-sm hover:bg-opacity-90 transition-colors flex items-center gap-2">
                     <Mail className="w-4 h-4" /> Contactar
                  </button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}

// Just adding Lock icon missing from import above to prevent error
import { Lock } from "lucide-react";
