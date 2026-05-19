import React, { useState } from "react";
import {
  Search,
  User,
  Settings,
  X,
  GraduationCap,
  Briefcase,
  Mail,
  CheckCircle,
  Eye,
  Building,
  Target
} from "lucide-react";

const contactosSimulados = [
  {
    id: 1,
    nombre: "Eliana Lorena Adrianzen Ordinola",
    carrera: "International Business",
    estado_academico: "Graduado de International Business.",
    experiencia: "",
    iniciales: "EA",
    estado: "disponible", // disponible, enviado, agregado, privado
  },
  {
    id: 2,
    nombre: "Carlos Alberto Quispe Condori",
    carrera: "Ingeniería Industrial",
    estado_academico: "Graduado de Ingeniería Industrial.",
    experiencia: "",
    iniciales: "CQ",
    estado: "disponible",
  },
  {
    id: 3,
    nombre: "KARLA HARUMY MARCELA CAPUÑAY WISA",
    carrera: "Ingeniería Empresarial",
    estado_academico: "Graduado de Ingeniería Empresarial.",
    experiencia: "Sin experiencia",
    iniciales: "KC",
    estado: "disponible",
  },
  {
    id: 4,
    nombre: "Javier Kanashiro Flores",
    carrera: "Administración de Empresas",
    estado_academico: "Graduado de Administración de Empresas.",
    experiencia: "",
    iniciales: "JK",
    estado: "disponible",
  },
  {
    id: 5,
    nombre: "Valeria Mendoza Rojas",
    carrera: "Marketing",
    estado_academico: "Graduado de Marketing.",
    experiencia: "1 año de experiencia.",
    iniciales: "VM",
    estado: "disponible",
  },
  {
    id: 6,
    nombre: "Diego Salazar Torres",
    carrera: "Ingeniería de Sistemas",
    estado_academico: "Graduado de Ingeniería de Sistemas.",
    experiencia: "Tecnología e Innovación.",
    iniciales: "DS",
    estado: "privado",
  },
  {
    id: 7,
    nombre: "Mariana López Vega",
    carrera: "Comunicaciones",
    estado_academico: "Graduado de Comunicaciones.",
    experiencia: "Marketing digital.",
    iniciales: "ML",
    estado: "agregado",
  },
  {
    id: 8,
    nombre: "Rodrigo Fernández Campos",
    carrera: "Administración",
    estado_academico: "Graduado de Administración.",
    experiencia: "Emprendimiento.",
    iniciales: "RF",
    estado: "enviado",
  }
];

export function ViewNetworking() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeChip, setActiveChip] = useState("");
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isVisibilityModalOpen, setIsVisibilityModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const [contactMessage, setContactMessage] = useState("");
  const [contactReason, setContactReason] = useState("Networking profesional");

  const [contactos, setContactos] = useState(contactosSimulados);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 500);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setActiveChip("");
    handleSearch();
  };

  const filteredContactos = isSearching ? [] : contactos.filter(c => {
    if (searchTerm.toLowerCase() === "vacio") return false;
    if (activeChip && !c.carrera.includes(activeChip) && !c.experiencia.includes(activeChip)) {
        // Generic chip match logic for simulation
        if (activeChip !== "Mi carrera" && activeChip !== "Egresados recientes") return false;
    }
    return true;
  });

  const handleContactClick = (contacto: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedContact(contacto);
    setIsContactModalOpen(true);
  };

  const handleSendContactRequest = () => {
    if (selectedContact) {
      setContactos(contactos.map(c => c.id === selectedContact.id ? { ...c, estado: "enviado" } : c));
    }
    setIsContactModalOpen(false);
    showToast("Solicitud enviada correctamente.");
    setContactMessage("");
    setContactReason("Networking profesional");
  };

  const openProfile = (contacto: any) => {
    setSelectedContact(contacto);
    setIsProfileModalOpen(true);
  };

  const quickFilters = [
    "Mi carrera", "Mi promoción", "Tecnología e Innovación", "Emprendimiento", "Mentores", "Egresados recientes", "Empresas activas"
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

      {/* 1. Encabezado principal */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-gray-200 pb-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-900 mb-1">Networking</h1>
        </div>
        <button onClick={() => setIsVisibilityModalOpen(true)} className="bg-white border border-[#11216a] text-[#11216a] px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-50 flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap">
           <User className="w-4 h-4" /> Mi Networking
        </button>
      </div>

      {/* 2. Layout general */}
      <div className="flex flex-col xl:flex-row gap-6">
        
        {/* Columna Izquierda: Filtros */}
        <div className="w-full xl:w-1/4 shrink-0">
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sticky top-6">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="font-bold text-gray-900 text-lg">Buscar Contactos</h2>
                 <button onClick={clearFilters} className="text-xs text-blue-600 hover:text-blue-800 font-semibold">Limpiar filtros</button>
              </div>

              <div className="space-y-4">
                 <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Palabras claves</label>
                    <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Nombre, apellido o palabras claves" className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                 </div>
                 
                 <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Unidad</label>
                    <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700">
                       <option>Todas</option>
                       <option>Ciencias Empresariales</option>
                       <option>Ingeniería</option>
                       <option>Arquitectura</option>
                       <option>Administración Hotelera</option>
                       <option>Turismo y Gastronomía</option>
                       <option>Educación</option>
                       <option>Artes y Humanidades</option>
                       <option>Comunicación</option>
                       <option>Ciencias de la Salud</option>
                       <option>Derecho</option>
                       <option>Instituto de Emprendedores USIL</option>
                    </select>
                 </div>

                 <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Empresa</label>
                    <input type="text" placeholder="Nombre de la empresa" className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                 </div>

                 <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Cargo</label>
                    <input type="text" placeholder="Nombre del cargo" className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                 </div>

                 <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Carrera</label>
                    <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700">
                       <option>Todas las carreras</option>
                       <option>Administración de Empresas</option>
                       <option>Ingeniería Industrial</option>
                       <option>Ingeniería Empresarial</option>
                       <option>International Business</option>
                       <option>Marketing</option>
                       <option>Ingeniería de Sistemas</option>
                       <option>Comunicaciones</option>
                    </select>
                 </div>

                 <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Posgrados</label>
                    <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700">
                       <option>Todos los posgrados</option>
                       <option>Maestría en Administración de Negocios</option>
                       <option>Maestría en Gestión Pública</option>
                       <option>Maestría en Dirección de Marketing</option>
                       <option>Doctorado en Administración</option>
                    </select>
                 </div>

                 <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Área de interés</label>
                    <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700">
                       <option>Todas las áreas de interés</option>
                       <option>Emprendimiento</option>
                       <option>Idiomas</option>
                       <option>Tecnología e Innovación</option>
                    </select>
                 </div>

                 <div className="flex gap-3">
                    <div className="flex-1">
                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">Año inicio</label>
                       <input type="number" placeholder="YYYY" className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a]" />
                    </div>
                    <div className="flex-1">
                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">Año egreso</label>
                       <input type="number" placeholder="YYYY" className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a]" />
                    </div>
                 </div>

                 <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Años de experiencia</label>
                    <input type="number" placeholder="Ej: 3" className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a]" />
                 </div>

                 <button onClick={handleSearch} className="w-full bg-[#11216a] text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-sm transition-colors mt-4">
                    <Search className="w-4 h-4" /> Buscar
                 </button>
              </div>
           </div>
        </div>

        {/* Columna Derecha: Contenido y Grilla */}
        <div className="w-full xl:w-3/4 flex flex-col gap-6">
           
           {/* 12. Panel de sugerencias */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                 <h3 className="font-bold text-gray-900 text-base mb-1">Conecta con la comunidad USIL</h3>
                 <p className="text-sm text-gray-500">Encuentra perfiles afines a tu carrera, intereses profesionales o experiencia laboral.</p>
              </div>
              <button onClick={() => setIsVisibilityModalOpen(true)} className="w-full sm:w-auto bg-gray-50 text-gray-700 border border-gray-300 px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-100 transition-colors shadow-sm whitespace-nowrap">
                 Configurar mi visibilidad
              </button>
           </div>

           {/* 4. Zona de descripción */}
           <div className="text-center bg-gray-50/50 rounded-xl py-6 border border-gray-100 shadow-sm">
              <h2 className="font-bold text-xl text-[#11216a] mb-2 flex items-center justify-center gap-2">
                 <Target className="w-5 h-5 text-[#00A3E0]" /> Networking
              </h2>
              <p className="text-gray-600 text-sm">Espacio para que la comunidad se conecte entre sí y pueda interactuar.</p>
           </div>

           {/* 11. Accesos rápidos */}
           <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {quickFilters.map((chip, i) => (
                <button 
                  key={i}
                  onClick={() => {
                     setActiveChip(activeChip === chip ? "" : chip);
                     handleSearch();
                  }}
                  className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${activeChip === chip ? 'bg-[#11216a] text-white border-[#11216a]' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50 shadow-sm'}`}
                >
                  {chip}
                </button>
              ))}
           </div>

           {/* 5. Resultados de búsqueda */}
           {isSearching ? (
             <div className="py-20 text-center animate-pulse border border-gray-100 rounded-xl bg-white">
                <Search className="w-10 h-10 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Buscando contactos...</p>
             </div>
           ) : filteredContactos.length > 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredContactos.map((contacto) => (
                   <div key={contacto.id} onClick={() => openProfile(contacto)} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:border-gray-300 transition-all cursor-pointer flex flex-col h-full hover:shadow-md">
                      <div className="flex flex-col items-center text-center flex-1">
                         <div className="w-16 h-16 rounded-full bg-blue-50 text-[#11216a] font-bold text-xl flex items-center justify-center mb-4 border border-blue-100 shadow-sm relative">
                            {contacto.iniciales}
                            {contacto.estado === "disponible" && <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" title="Disponible"></span>}
                         </div>
                         <h3 className="font-bold text-gray-900 text-[15px] leading-tight mb-2 hover:text-[#11216a] transition-colors">{contacto.nombre}</h3>
                         
                         <div className="flex flex-col items-center text-xs text-gray-500 gap-1.5 mb-3">
                            <span className="flex items-center gap-1.5 font-medium"><GraduationCap className="w-4 h-4 text-[#00A3E0]" /> {contacto.estado_academico}</span>
                            {contacto.experiencia && (
                               <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-gray-400" /> {contacto.experiencia}</span>
                            )}
                         </div>

                         <div className="mt-auto pt-2 w-full flex justify-center">
                            {contacto.estado === "disponible" && (
                               <span className="bg-green-50 text-green-700 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Disponible</span>
                            )}
                            {contacto.estado === "enviado" && (
                               <span className="bg-yellow-50 text-yellow-700 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Solicitud Enviada</span>
                            )}
                            {contacto.estado === "agregado" && (
                               <span className="bg-blue-50 text-[#11216a] px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Contacto Agregado</span>
                            )}
                            {contacto.estado === "privado" && (
                               <span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Perfil Privado</span>
                            )}
                         </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-gray-100">
                         {contacto.estado === "disponible" ? (
                            <button onClick={(e) => handleContactClick(contacto, e)} className="w-full bg-[#11216a] text-white py-2 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors shadow-sm flex justify-center items-center gap-2">
                               <Mail className="w-4 h-4" /> Contactar
                            </button>
                         ) : contacto.estado === "enviado" ? (
                             <button disabled className="w-full bg-gray-100 text-gray-500 py-2 rounded-md text-sm font-semibold transition-colors shadow-sm flex justify-center items-center gap-2">
                               <CheckCircle className="w-4 h-4" /> Pendiente
                            </button>
                         ) : (
                             <button onClick={(e) => { e.stopPropagation(); openProfile(contacto); }} className="w-full bg-white border border-[#11216a] text-[#11216a] py-2 rounded-md text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm flex justify-center items-center gap-2">
                               <Eye className="w-4 h-4" /> Ver Perfil
                            </button>
                         )}
                      </div>
                   </div>
                ))}
             </div>
           ) : (
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 py-20 px-6 text-center">
                 <div className="w-20 h-20 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-10 h-10 text-gray-400" />
                 </div>
                 <h3 className="font-bold text-gray-900 text-xl mb-2">No encontramos contactos con estos criterios</h3>
                 <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">Prueba ajustando los filtros laterales o ampliando tu búsqueda.</p>
                 <button onClick={clearFilters} className="px-6 py-2.5 border border-gray-300 text-gray-700 bg-white rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                   Limpiar filtros
                 </button>
             </div>
           )}

        </div>
      </div>

      {/* 7. Modal Contactar */}
      {isContactModalOpen && selectedContact && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white">
                  <h3 className="font-bold text-gray-900 text-lg">Enviar solicitud de contacto</h3>
                  <button onClick={() => setIsContactModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               <div className="p-6">
                  <div className="flex items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg border border-gray-100">
                     <div className="w-12 h-12 rounded-full bg-blue-100 text-[#11216a] font-bold flex items-center justify-center text-lg">{selectedContact.iniciales}</div>
                     <div>
                        <h4 className="font-bold text-gray-900">{selectedContact.nombre}</h4>
                        <p className="text-xs text-gray-600 mt-0.5">{selectedContact.estado_academico}</p>
                     </div>
                  </div>

                  <div className="space-y-4">
                     <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Motivo de contacto</label>
                        <select value={contactReason} onChange={(e) => setContactReason(e.target.value)} className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]">
                           <option>Networking profesional</option>
                           <option>Mentoría</option>
                           <option>Consulta laboral</option>
                           <option>Interés académico</option>
                           <option>Oportunidad de colaboración</option>
                        </select>
                     </div>
                     <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mensaje (Opcional)</label>
                        <textarea value={contactMessage} onChange={(e) => setContactMessage(e.target.value)} placeholder="Escribe un mensaje breve para presentarte..." className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] min-h-[100px]"></textarea>
                     </div>
                  </div>
               </div>
               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button onClick={() => setIsContactModalOpen(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                     Cancelar
                  </button>
                  <button onClick={handleSendContactRequest} className="px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors shadow-sm">
                     Enviar solicitud
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* 8. Modal de perfil */}
      {isProfileModalOpen && selectedContact && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="h-24 bg-[#11216a] relative">
                   <button onClick={() => setIsProfileModalOpen(false)} className="absolute top-3 right-3 bg-white/20 text-white rounded-full p-1.5 hover:bg-white/30 transition-colors">
                      <X className="w-4 h-4" />
                   </button>
               </div>
               <div className="px-6 pb-6 pt-0 relative text-center">
                  <div className="w-20 h-20 rounded-full bg-white border-4 border-white shadow-sm flex items-center justify-center text-3xl font-bold text-[#11216a] -mt-10 mb-4 relative z-10 mx-auto">
                     <span className="bg-blue-50 w-full h-full rounded-full flex items-center justify-center border border-blue-100">{selectedContact.iniciales}</span>
                  </div>
                  
                  <h2 className="text-xl font-bold text-gray-900 mb-1">{selectedContact.nombre}</h2>
                  <p className="text-sm text-gray-500 font-medium mb-4">{selectedContact.carrera}</p>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-100 text-left space-y-3">
                     <div className="flex items-start gap-2.5">
                        <GraduationCap className="w-4 h-4 text-[#00A3E0] shrink-0 mt-0.5" />
                        <div>
                           <p className="text-xs font-bold text-gray-500 uppercase">Unidad Académica</p>
                           <p className="text-sm text-gray-900">{selectedContact.carrera.includes('Ingeniería') ? 'Ingeniería' : 'Ciencias Empresariales'}</p>
                        </div>
                     </div>
                     {(selectedContact.experiencia && selectedContact.experiencia !== "Sin experiencia") && (
                       <div className="flex items-start gap-2.5">
                          <Briefcase className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                          <div>
                             <p className="text-xs font-bold text-gray-500 uppercase">Experiencia & Intereses</p>
                             <p className="text-sm text-gray-900">{selectedContact.experiencia}</p>
                          </div>
                       </div>
                     )}
                  </div>

                  <div className="flex gap-3">
                     <button onClick={() => setIsProfileModalOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                        Cerrar
                     </button>
                     {selectedContact.estado === "disponible" && (
                       <button onClick={() => { setIsProfileModalOpen(false); setIsContactModalOpen(true); }} className="flex-1 px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors shadow-sm flex items-center justify-center gap-2">
                          <Mail className="w-4 h-4" /> Contactar
                       </button>
                     )}
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* 13. Modal de visibilidad */}
      {isVisibilityModalOpen && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
                  <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2"><Settings className="w-5 h-5 text-[#11216a]" /> Visibilidad</h3>
                  <button onClick={() => setIsVisibilityModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               <div className="p-6 overflow-y-auto max-h-[70vh]">
                  
                  <div className="space-y-6">
                     <div>
                         <label className="block text-sm font-semibold text-gray-900 mb-2">¿Mostrar mi perfil en Networking?</label>
                         <div className="flex gap-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <label className="flex items-center gap-2 cursor-pointer">
                               <input type="radio" name="show" className="text-[#11216a]" defaultChecked /> <span className="text-sm font-medium">Sí</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                               <input type="radio" name="show" className="text-[#11216a]" /> <span className="text-sm font-medium">No</span>
                            </label>
                         </div>
                     </div>

                     <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Mostrar mi perfil a:</label>
                        <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]">
                           <option>Toda la comunidad</option>
                           <option>Mi carrera</option>
                           <option>Mi unidad</option>
                           <option>Mi generación</option>
                        </select>
                     </div>

                     <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">Preferencias de datos visibles:</label>
                        <div className="space-y-3">
                           <label className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                              <span className="text-sm font-medium text-gray-700">Mostrar correo</span>
                              <input type="checkbox" className="w-4 h-4 text-[#11216a] rounded border-gray-300" defaultChecked />
                           </label>
                           <label className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                              <span className="text-sm font-medium text-gray-700">Mostrar LinkedIn</span>
                              <input type="checkbox" className="w-4 h-4 text-[#11216a] rounded border-gray-300" defaultChecked />
                           </label>
                           <label className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                              <span className="text-sm font-medium text-gray-700">Mostrar CV</span>
                              <input type="checkbox" className="w-4 h-4 text-[#11216a] rounded border-gray-300" />
                           </label>
                           <label className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                              <span className="text-sm font-medium text-gray-700">Mostrar celular</span>
                              <input type="checkbox" className="w-4 h-4 text-[#11216a] rounded border-gray-300" />
                           </label>
                        </div>
                     </div>
                  </div>

               </div>
               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
                  <button onClick={() => setIsVisibilityModalOpen(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                     Cancelar
                  </button>
                  <button onClick={() => { setIsVisibilityModalOpen(false); showToast("Preferencias guardadas."); }} className="px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors shadow-sm">
                     Guardar preferencias
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
}

