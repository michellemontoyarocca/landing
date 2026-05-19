import React, { useState } from "react";
import {
  FileText,
  User,
  Settings,
  Link as LinkIcon,
  Video,
  Image as ImageIcon,
  CheckCircle,
  FileBadge,
  Globe,
  Camera,
  FolderOpen,
  Briefcase,
  MonitorPlay,
  PlayCircle,
  Link2,
  X,
  UploadCloud,
  Check,
  Download,
  ListChecks,
  SlidersHorizontal,
  Edit2,
  Sparkles
} from "lucide-react";

export function ViewPortafolio() {
  const [portfolioType, setPortfolioType] = useState("0");
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="w-full max-w-6xl mx-auto pb-10">
      
      <div className="flex flex-col xl:flex-row gap-6">
          
          {/* ========================================== */}
          {/* COLUMNA PRINCIPAL (70%)                    */}
          {/* ========================================== */}
          <div className="xl:w-2/3 space-y-6">
              
              {/* 1. Formulario Preferencia */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h1 className="text-xl font-bold text-gray-900 mb-6 flex flex-col sm:flex-row sm:items-center gap-2">
                      ¿Qué portafolio desea usar? 
                      <small className="text-sm font-normal text-usil-navy bg-blue-50/50 border border-blue-100 px-2.5 py-1 rounded-md flex items-center gap-1.5 w-fit mt-1 sm:mt-0">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <strong>Actualmente:</strong> Portafolio Reqlut
                      </small>
                  </h1>
                  
                  <form className="flex flex-col md:flex-row gap-4 items-end" onSubmit={(e) => e.preventDefault()}>
                      <div className="w-full md:w-1/3">
                          <label htmlFor="portfolioType" className="block text-sm font-semibold text-gray-700 mb-2">Portafolio</label>
                          <div className="relative">
                              <select 
                                  id="portfolioType" 
                                  className="w-full bg-white border border-gray-300 rounded-md pl-3 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-usil-navy outline-none appearance-none cursor-pointer"
                                  value={portfolioType}
                                  onChange={(e) => setPortfolioType(e.target.value)}
                              >
                                  <option value="0">Portafolio de Reqlut</option>
                                  <option value="1">Portafolio externo</option>
                              </select>
                          </div>
                      </div>
                      
                      {portfolioType === "1" && (
                          <div className="w-full md:w-1/3 animate-in fade-in slide-in-from-top-2 duration-300">
                              <label htmlFor="portfolioUrl" className="block text-sm font-semibold text-gray-700 mb-2">Url de tu portafolio</label>
                              <div className="relative">
                                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                  <input type="url" id="portfolioUrl" className="w-full bg-white border border-gray-300 rounded-md pl-9 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-usil-navy outline-none transition-all" placeholder="https://..." />
                              </div>
                          </div>
                      )}
                      
                      <div className="w-full md:w-auto mt-4 md:mt-0">
                          <button type="submit" className="w-full md:w-auto bg-usil-navy text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2">
                              Guardar preferencia
                          </button>
                      </div>
                  </form>
                  <p className="text-xs text-gray-500 mt-4 flex items-start gap-1.5">
                      <Globe className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      El portafolio seleccionado será visible para empresas, reclutadores o contactos autorizados según la configuración de tu perfil.
                  </p>
              </div>
  
              {/* 2. Bloque Principal Informativo */}
              <div className={`space-y-6 transition-all duration-300 ${portfolioType === "1" ? "opacity-50 grayscale pointer-events-none" : ""}`}>
                  
                  {/* Banner CTA */}
                  <div className="bg-[#f8fafd] border border-blue-100 rounded-xl p-8 text-center relative overflow-hidden">
                      <div className="relative z-10 flex flex-col items-center">
                          <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-usil-cyan mb-4 border border-blue-50 rotate-3">
                              <MonitorPlay className="w-6 h-6" />
                          </div>
                          <h3 className="text-xl font-bold text-usil-navy mb-3">Cree su portafolio multimedia</h3>
                          <p className="text-sm text-gray-600 mb-6 max-w-lg mx-auto leading-relaxed">
                              Un portafolio con imágenes y/o videos de tus trabajos o proyectos es una forma efectiva de mostrar tus logros. Aprovecha esta oportunidad que te brinda Aliados USIL y crea tu portafolio profesional.
                          </p>
                          <div className="flex flex-col sm:flex-row items-center gap-3">
                              <button 
                                  onClick={() => setIsModalOpen(true)} 
                                  className="bg-usil-navy text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-opacity-90 transition-colors shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center"
                              >
                                  <UploadCloud className="w-4 h-4" /> Agregar ítem
                              </button>
                              <button className="bg-white text-gray-700 border border-gray-300 px-6 py-2.5 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors w-full sm:w-auto justify-center">
                                  Ver ejemplo
                              </button>
                          </div>
                      </div>
                  </div>
  
                  {/* Ejemplo e Info (Grid) */}
                  <div className="grid md:grid-cols-2 gap-6">
                      
                      {/* Portafolio Vacío / Ejemplo */}
                      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center min-h-[300px]">
                          <FolderOpen className="w-16 h-16 text-gray-200 mb-4" />
                          <h4 className="text-lg font-bold text-gray-800 mb-2">Aún no tienes ítems</h4>
                          <p className="text-sm text-gray-500 mb-5 max-w-[250px]">
                              Agrega proyectos, evidencias o trabajos destacados para fortalecer tu perfil profesional.
                          </p>
                          <button 
                              onClick={() => setIsModalOpen(true)}
                              className="text-usil-cyan hover:text-usil-navy font-semibold text-sm transition-colors"
                          >
                              Agregar primer ítem &rarr;
                          </button>
                      </div>
                      
                      {/* Referencia Visual */}
                      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden group">
                          <div className="h-[220px] bg-gray-50 relative overflow-hidden border-b border-gray-100 p-4 flex items-center justify-center">
                              <img 
                                  src="https://reqlut2.s3.amazonaws.com/images/ejemplo_portafolio.png" 
                                  alt="Ejemplo de portafolio" 
                                  className="max-h-full w-auto object-contain shadow-sm rounded border border-gray-200 group-hover:scale-105 transition-transform duration-500" 
                              />
                          </div>
                          <div className="p-4 bg-gray-50 flex justify-end flex-1 items-end pt-0">
                              <span className="text-[11px] font-medium text-gray-400">Ejemplo de un portafolio en Reqlut</span>
                          </div>
                      </div>
                  </div>
  
                  {/* Qué agregar & Carreras */}
                  <div className="grid md:grid-cols-2 gap-6">
                      
                      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                          <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                              <FileBadge className="w-4 h-4 text-usil-cyan" /> ¿Qué puedes agregar?
                          </h4>
                          <div className="grid grid-cols-2 gap-y-3 gap-x-2">
                              {['Imágenes de proyectos', 'Videos y animaciones', 'Presentaciones', 'Certificaciones', 'Enlaces externos', 'Trabajos académicos', 'Proyectos profesionales', 'Evidencias de logros'].map((item, i) => (
                                  <div key={i} className="flex items-center gap-2 text-[13px] text-gray-600">
                                      <Check className="w-3 h-3 text-green-500 shrink-0" />
                                      {item}
                                  </div>
                              ))}
                          </div>
                      </div>
  
                      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                          <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                              <Briefcase className="w-4 h-4 text-usil-cyan" /> Carreras especialmente útiles
                          </h4>
                          <div className="flex flex-wrap gap-2">
                              {['Diseño gráfico', 'Diseño industrial', 'Publicidad y marketing', 'Arquitectura', 'Arte y dibujo', 'Fotografía', 'Desarrollo web', 'Comunicaciones', 'Emprendimiento', 'Gastronomía'].map((carrera, i) => (
                                  <span key={i} className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md text-xs border border-gray-200">
                                      {carrera}
                                  </span>
                              ))}
                          </div>
                      </div>
                      
                  </div>
  
              </div>
          </div>
  
          {/* ========================================== */}
          {/* COLUMNA LATERAL PERFIL (30%)               */}
          {/* ========================================== */}
          <div className="xl:w-1/3 hidden xl:block space-y-4">
              
              {/* Resumen Perfil */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="bg-[linear-gradient(to_bottom_right,#f8fafd,#ffffff)] p-6 text-center border-b border-gray-100">
                      <div className="relative w-20 h-20 mx-auto mb-3">
                          <div className="w-full h-full rounded-full bg-gray-100 border border-gray-200 shadow-sm flex items-center justify-center text-gray-400">
                              <User className="w-10 h-10 stroke-[1.5]" />
                          </div>
                          <button className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-usil-navy text-white text-xs flex items-center justify-center border-2 border-white hover:bg-usil-cyan transition-colors">
                              <Camera className="w-3 h-3" />
                          </button>
                      </div>
                      <h3 className="font-bold text-gray-900 text-[15px] mb-1">Andrea Castro Haro</h3>
                      <p className="text-[11px] text-gray-500 uppercase tracking-wide">Business, Egresado (2024)</p>
                  </div>
                  
                  <div className="p-5">
                      <div className="flex items-center gap-4 mb-4 bg-green-50 rounded-lg p-3 border border-green-100">
                          <div className="relative w-10 h-10 shrink-0">
                              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                                  <path fill="none" stroke="#e2e8f0" strokeWidth="3" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                  <path fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                              </svg>
                              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-green-700">100%</span>
                          </div>
                          <div>
                              <div className="text-sm font-bold text-green-800 flex items-center gap-1">
                                  <CheckCircle className="w-4 h-4" /> Perfil completo
                              </div>
                              <div className="text-xs text-green-600 mt-0.5">Visibilidad óptima activada</div>
                          </div>
                      </div>
                      <button className="w-full bg-white border border-gray-300 text-gray-700 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                          Ver mi perfil
                      </button>
                  </div>
              </div>
  
              {/* Recomendación Portafolio */}
              <div className="bg-usil-navy rounded-xl shadow-sm border border-usil-navy text-white overflow-hidden p-5">
                  <div className="flex gap-3">
                      <div className="bg-white/20 p-2 rounded-lg h-fit shrink-0">
                          <CheckCircle className="w-5 h-5 text-white" />
                      </div>
                      <div>
                          <h4 className="font-bold text-sm mb-1.5">Completa tu Portafolio</h4>
                          <p className="text-xs text-blue-100 mb-3 opacity-90 leading-relaxed">
                              Los perfiles con al menos 3 proyectos tienen el doble de probabilidades de ser contactados.
                          </p>
                          <div className="space-y-2">
                              <div className="flex items-center gap-2 text-xs text-white/80"><CheckCircle className="w-3 h-3 opacity-50" /> Agregar foto o portada</div>
                              <div className="flex items-center gap-2 text-xs text-white/80"><CheckCircle className="w-3 h-3 opacity-50" /> Añadir descripción</div>
                              <div className="flex items-center gap-2 text-xs text-white/80"><CheckCircle className="w-3 h-3 text-green-400" /> Confirmar privacidad</div>
                          </div>
                      </div>
                  </div>
              </div>
  
              {/* Accesos Rápidos CV */}
              <div className="space-y-3 pt-2">
                  <button className="w-full bg-white border border-gray-300 py-2.5 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2">
                      <FileText className="w-4 h-4 text-gray-500" /> Cambiar CV adjunto
                  </button>
                  
                  <div className="bg-gradient-to-br from-[#f8fafd] to-white rounded-xl border border-blue-100 shadow-sm p-5 text-center">
                      <h5 className="text-sm font-bold text-usil-navy flex items-center justify-center gap-1.5 mb-2">
                          <Sparkles className="w-4 h-4 text-usil-cyan" /> Potencia tu CV con IA
                      </h5>
                      <p className="text-xs text-gray-500 mb-4 px-2">Descubre tus fortalezas y áreas de mejora con nuestro análisis inteligente.</p>
                      <div className="space-y-2.5">
                          <button className="w-full bg-usil-navy text-white py-2 rounded-md text-xs font-semibold hover:bg-opacity-90 transition-colors">
                              Analizar CV de la Plataforma
                          </button>
                          <button className="w-full bg-white border border-gray-300 text-gray-700 py-2 rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors">
                              Analizar CV adjunto
                          </button>
                      </div>
                  </div>
              </div>
  
          </div>
  
      </div>
      
      {/* MODAL SIMULADO "Agregar Ítem" */}
      {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
              <div 
                  className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-in zoom-in-95 duration-200"
                  onClick={(e) => e.stopPropagation()}
              >
                  <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                      <h3 className="font-bold text-gray-900">Agregar ítem al portafolio</h3>
                      <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-white border border-gray-200 rounded-md p-1 shadow-sm transition-colors">
                          <X className="w-4 h-4" />
                      </button>
                  </div>
                  
                  <div className="p-6 space-y-4">
                      <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Título del proyecto</label>
                          <input type="text" className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-usil-navy outline-none" placeholder="Ej. Rediseño de marca, App Web..." />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tipo de ítem</label>
                              <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-usil-navy outline-none cursor-pointer">
                                  <option>Proyecto académico</option>
                                  <option>Proyecto profesional</option>
                                  <option>Enlace / Web</option>
                                  <option>Video / Animación</option>
                                  <option>Documento / Presentación</option>
                              </select>
                          </div>
                          <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Visibilidad</label>
                              <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-usil-navy outline-none cursor-pointer">
                                  <option>Visible para empresas (Recomendado)</option>
                                  <option>Público</option>
                                  <option>Solo yo (Privado)</option>
                              </select>
                          </div>
                      </div>
                      
                      <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Descripción breve</label>
                          <textarea className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-usil-navy outline-none min-h-[80px]" placeholder="Breve resumen del proyecto y tu participación..."></textarea>
                      </div>
  
                      <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Archivo / Enlace</label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer transition-colors group">
                              <div className="w-12 h-12 rounded-full bg-blue-50 text-usil-cyan mx-auto flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                  <UploadCloud className="w-6 h-6" />
                              </div>
                              <p className="text-sm font-medium text-gray-700">Haz clic para buscar un archivo</p>
                              <p className="text-xs text-gray-500 mt-1">Soporta PNG, JPG, PDF o URL corta</p>
                          </div>
                      </div>
                  </div>
                  
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-xl">
                      <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 shadow-sm">
                          Cancelar
                      </button>
                      <button onClick={() => setIsModalOpen(false)} className="px-5 py-2 bg-usil-navy text-white rounded-md text-sm font-medium hover:bg-opacity-90 shadow-sm flex items-center gap-2">
                          <Check className="w-4 h-4" /> Guardar ítem
                      </button>
                  </div>
              </div>
          </div>
      )}
  
    </div>
  );
}
