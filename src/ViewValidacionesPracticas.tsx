import React, { useState } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Eye,
  FileText,
  Lock,
  Upload,
  Download,
  X,
  AlertCircle,
  FileSearch,
  Check
} from "lucide-react";

export function ViewValidacionPracticas() {
  const [expandedPeriod1, setExpandedPeriod1] = useState(true);
  const [expandedPeriod2, setExpandedPeriod2] = useState(false);
  const [expandedEvaluations1, setExpandedEvaluations1] = useState(true);

  // Modals
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showViewDocModal, setShowViewDocModal] = useState(false);
  const [showUploadDocModal, setShowUploadDocModal] = useState(false);
  const [showEvalModal, setShowEvalModal] = useState(false);

  // Toasts / States
  const [toastMessage, setToastMessage] = useState("");
  const [isDocUploaded, setIsDocUploaded] = useState(false);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-10 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 z-50 animate-in slide-in-from-bottom-5">
          <CheckCircle className="w-5 h-5 hidden md:block" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* 1. Header principal del módulo & 2. Indicadores */}
      <div className="bg-gradient-to-r from-[#0c184e] to-[#11216a] rounded-2xl shadow-sm border border-[#11216a]/20 p-6 lg:p-8 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <div className="text-blue-200 text-xs font-medium mb-2 flex items-center gap-2">
                Inicio <span className="text-blue-400">/</span> Validaciones de Prácticas
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white flex items-center gap-3">
                <Briefcase className="w-7 h-7" /> Validaciones de Prácticas
              </h1>
            </div>
            <button
              onClick={() => setShowRegisterModal(true)}
              className="bg-white text-[#11216a] px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors shadow-sm shrink-0"
            >
              + Registrarme
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-black text-white mb-1">2</span>
              <span className="text-[10px] sm:text-xs font-bold text-blue-200 uppercase tracking-wider">Períodos</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-black text-white mb-1">1</span>
              <span className="text-[10px] sm:text-xs font-bold text-blue-200 uppercase tracking-wider">Asignados</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center col-span-2 md:col-span-1">
              <span className="text-3xl font-black text-white mb-1">1</span>
              <span className="text-[10px] sm:text-xs font-bold text-blue-200 uppercase tracking-wider">Evaluaciones</span>
            </div>
          </div>
        </div>
      </div>

      {/* 9. Mejoras de claridad - Card informativa */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-6">
        <h3 className="font-bold text-[#11216a] text-base mb-2">Seguimiento de tus prácticas</h3>
        <p className="text-sm text-gray-600 mb-4">Revisa el estado de cada período, completa las acciones requeridas y consulta tus evaluaciones.</p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border border-gray-200 flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-gray-500" /> Registro</span>
          <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border border-gray-200 flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-gray-500" /> Documentos</span>
          <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border border-gray-200 flex items-center gap-1.5"><ClipboardList className="w-3.5 h-3.5 text-gray-500" /> Evaluaciones</span>
          <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border border-gray-200 flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-gray-500" /> Calificación final</span>
        </div>
      </div>

      {/* 3. Card de período activa 2025-0 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-4 overflow-hidden">
        {/* Header Periodo 1 */}
        <div 
           className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 cursor-pointer hover:bg-gray-50 transition-colors border-b border-transparent"
           onClick={() => setExpandedPeriod1(!expandedPeriod1)}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 border border-blue-100 rounded-lg flex items-center justify-center shrink-0">
               <Calendar className="w-5 h-5 text-[#11216a]" />
            </div>
            <div>
               <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">Validación de Practicas 2025-0</h3>
               <p className="text-sm text-gray-500 font-medium mt-0.5">1 de Ene, 2025 - 16 de Mar, 2025</p>
            </div>
          </div>
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
             <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5">
               <CheckCircle className="w-4 h-4" /> Completado
             </div>
             <button className="p-1 text-gray-400 hover:text-gray-700">
                {expandedPeriod1 ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
             </button>
          </div>
        </div>

        {/* Contenido Periodo 1 */}
        {expandedPeriod1 && (
          <div className="px-5 pb-6 pt-2 border-t border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200">
             
             {/* 15. Timeline compacto */}
             <div className="mb-8 pt-4">
               <div className="flex items-center justify-between relative">
                 <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
                 <div className="absolute left-0 top-1/2 w-full h-0.5 bg-emerald-500 -z-10 -translate-y-1/2"></div>
                 
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-sm">
                       <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 hidden sm:block">Registro</span>
                 </div>
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-sm">
                       <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 hidden sm:block">Validación</span>
                 </div>
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-sm">
                       <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 hidden sm:block">Documento</span>
                 </div>
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-sm">
                       <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 hidden sm:block">Evaluación</span>
                 </div>
               </div>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="space-y-6">
                 {/* 4. Sección Acciones */}
                 <div>
                    <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Acciones</h4>
                    <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group">
                       <div className="absolute top-3 right-3 text-emerald-600 flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-md shadow-sm border border-emerald-100 text-xs font-bold font-mono">
                          Aprobado
                       </div>
                       <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm border border-emerald-100 text-emerald-600">
                          <ClipboardList className="w-7 h-7" />
                       </div>
                       <h5 className="font-bold text-emerald-900 text-base mb-1 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          Validación de prácticas
                       </h5>
                    </div>
                 </div>

                 {/* 5. Documentos Requeridos */}
                 <div>
                    <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Documentos Requeridos</h4>
                    <div className="bg-emerald-50 bg-opacity-30 border border-emerald-200 rounded-lg p-4 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                             <Check className="w-4 h-4 font-bold" />
                          </div>
                          <div>
                             <p className="font-bold text-gray-900 text-sm">Constancia</p>
                             <p className="text-[11px] text-gray-500 font-medium">Subido el 15/03/2025</p>
                          </div>
                       </div>
                       <button onClick={() => setShowViewDocModal(true)} className="flex items-center gap-2 border border-emerald-600 text-emerald-700 px-3 py-1.5 rounded-md text-xs font-bold hover:bg-emerald-50 transition-colors bg-white">
                          <Eye className="w-4 h-4" /> Ver
                       </button>
                    </div>
                 </div>
               </div>

               {/* 6. Sección Evaluaciones */}
               <div>
                  <div 
                    className="flex justify-between items-center mb-3 cursor-pointer group"
                    onClick={() => setExpandedEvaluations1(!expandedEvaluations1)}
                  >
                     <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 w-full">
                        <ClipboardList className="w-4 h-4 text-gray-400 group-hover:text-[#11216a]" /> Evaluaciones
                        <div className="h-px bg-gray-200 flex-1 ml-2"></div>
                     </h4>
                     <button className="text-gray-400 group-hover:text-[#11216a] ml-2">
                        {expandedEvaluations1 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                     </button>
                  </div>
                  
                  {expandedEvaluations1 && (
                     <div className="space-y-3 animate-in fade-in duration-200">
                        <div className="border border-gray-200 rounded-lg p-4 bg-white hover:border-[#11216a] transition-colors cursor-pointer group shadow-sm" onClick={() => setShowEvalModal(true)}>
                           <div className="flex justify-between items-center mb-2">
                              <h5 className="font-bold text-gray-900 text-sm group-hover:text-[#11216a]">Encuesta de empleador</h5>
                              <div className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border border-emerald-200">Completado</div>
                           </div>
                           <div className="flex justify-between items-center mt-3">
                              <span className="text-xs text-gray-500 font-medium">600 hrs</span>
                              <div className="bg-cyan-50 text-cyan-700 border border-cyan-200 px-2.5 py-1 rounded-md text-xs font-bold font-mono">19.00</div>
                           </div>
                        </div>

                        <div className="border-2 border-[#11216a] rounded-lg p-4 bg-blue-50/30 flex justify-between items-center mt-4">
                           <h5 className="font-bold text-[#11216a] text-sm">Calificación final</h5>
                           <div className="bg-[#11216a] text-white px-3 py-1.5 rounded-md text-sm font-bold font-mono shadow-sm">19.00</div>
                        </div>
                     </div>
                  )}
               </div>
             </div>
          </div>
        )}
      </div>

      {/* 7. Segunda card colapsada 2024-2 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8 overflow-hidden">
        {/* Header Periodo 2 */}
        <div 
           className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 cursor-pointer hover:bg-gray-50 transition-colors border-b border-transparent"
           onClick={() => setExpandedPeriod2(!expandedPeriod2)}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 border border-gray-200 rounded-lg flex items-center justify-center shrink-0">
               <Calendar className="w-5 h-5 text-gray-500" />
            </div>
            <div>
               <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">Validación de Prácticas 2024-2</h3>
               <p className="text-sm text-gray-500 font-medium mt-0.5">17 de Ago, 2024 - 30 de Dic, 2024</p>
            </div>
          </div>
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
             <div className="bg-gray-100 text-gray-700 border border-gray-200 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5">
               <Lock className="w-3.5 h-3.5" /> Cerrado
             </div>
             <button className="p-1 text-gray-400 hover:text-gray-700">
                {expandedPeriod2 ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
             </button>
          </div>
        </div>

        {/* Contenido Periodo 2 */}
        {expandedPeriod2 && (
          <div className="px-5 pb-6 pt-2 border-t border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200">
             
             {/* Timeline para 2024-2 */}
             <div className="mb-8 pt-4 opacity-70">
               <div className="flex items-center justify-between relative">
                 <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
                 <div className="absolute left-0 top-1/2 w-1/2 h-0.5 bg-emerald-500 -z-10 -translate-y-1/2"></div>
                 
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-sm">
                       <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 hidden sm:block">Registro</span>
                 </div>
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-sm">
                       <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 hidden sm:block">Validación</span>
                 </div>
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                    <div className="w-6 h-6 rounded-full bg-white border-2 border-amber-400 flex items-center justify-center shadow-sm">
                       <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 hidden sm:block text-amber-600">Documento</span>
                 </div>
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                    <div className="w-6 h-6 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center shadow-sm">
                       <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 hidden sm:block">Evaluación</span>
                 </div>
               </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Acciones</h4>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center shrink-0">
                           <ClipboardList className="w-4 h-4" />
                        </div>
                        <div>
                           <p className="font-bold text-gray-900 text-sm">Validación de prácticas</p>
                        </div>
                     </div>
                     <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Ver detalles</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Documentos Requeridos</h4>
                  <div className={`border rounded-lg p-4 transition-colors ${isDocUploaded ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50/50 border-amber-200'}`}>
                     <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                           <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isDocUploaded ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                              {isDocUploaded ? <Check className="w-4 h-4 font-bold" /> : <AlertCircle className="w-4 h-4" />}
                           </div>
                           <div>
                              <p className="font-bold text-gray-900 text-sm">Constancia</p>
                              {isDocUploaded ? (
                                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Subido</p>
                              ) : (
                                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-wider">Pendiente de carga</p>
                              )}
                           </div>
                        </div>
                        {isDocUploaded ? (
                           <button onClick={() => setShowViewDocModal(true)} className="flex items-center gap-1.5 border border-emerald-600 text-emerald-700 px-3 py-1.5 rounded-md text-xs font-bold hover:bg-emerald-50 transition-colors bg-white">
                             <Eye className="w-4 h-4" /> Ver
                           </button>
                        ) : (
                           <button onClick={() => setShowUploadDocModal(true)} className="flex items-center gap-1.5 bg-[#11216a] text-white px-3 py-1.5 rounded-md text-xs font-bold hover:bg-opacity-90 shadow-sm transition-colors">
                             <Upload className="w-4 h-4" /> Subir
                           </button>
                        )}
                     </div>
                     {!isDocUploaded && (
                        <p className="text-[11px] text-gray-600 border-t border-amber-100 pt-2 mt-2 font-medium">Al culminar tu práctica debes subir tu constancia.</p>
                     )}
                  </div>
                </div>
             </div>
          </div>
        )}
      </div>

      {/* 8. Link inferior */}
      <div className="flex justify-end mt-4">
         <a href="#" className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#11216a] font-semibold hover:underline transition-colors bg-white px-4 py-2 border border-gray-200 rounded-lg shadow-sm">
            <FileSearch className="w-4 h-4" /> Directriz de Validación de Prácticas
         </a>
      </div>

      {/* 11. Modal Registrarme */}
      {showRegisterModal && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-auto overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10 shrink-0">
                  <h3 className="font-bold text-[#11216a] text-lg lg:text-xl flex items-center gap-2"><Briefcase className="w-5 h-5" /> Registro de práctica</h3>
                  <button onClick={() => setShowRegisterModal(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="p-6 overflow-y-auto stylish-scrollbar flex-1 space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Período *</label>
                        <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700">
                           <option>2025-0</option>
                           <option>2025-1</option>
                        </select>
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Modalidad *</label>
                        <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-700">
                           <option>Presencial</option>
                           <option>Híbrida</option>
                           <option>Remota</option>
                        </select>
                     </div>
                     <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Empresa *</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">RUC de la Empresa *</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Cargo o función *</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Fecha de inicio *</label>
                        <input type="date" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-600" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Fecha de fin (estimada)</label>
                        <input type="date" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] text-gray-600" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Horas estimadas *</label>
                        <input type="number" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" placeholder="Ej: 600" />
                     </div>
                  </div>
                  <div className="border-t border-gray-100 pt-4 mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                     <h4 className="md:col-span-2 text-sm font-bold text-gray-900 mb-1">Datos del Supervisor</h4>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nombre completo *</label>
                        <input type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Correo electrónico *</label>
                        <input type="email" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                     </div>
                  </div>
               </div>

               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
                  <button onClick={() => setShowRegisterModal(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={() => { setShowRegisterModal(false); showToast("Registro enviado correctamente para revisión."); }} className="px-6 py-2 bg-[#11216a] text-white rounded-lg text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors">
                     Enviar registro
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* 12. Modal "Ver documento" */}
      {showViewDocModal && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-auto overflow-hidden animate-in zoom-in-95 duration-200 h-[80vh] flex flex-col">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
                  <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2"><FileText className="w-5 h-5 text-gray-400" /> Constancia</h3>
                  <button onClick={() => setShowViewDocModal(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="flex-1 bg-gray-200 flex items-center justify-center p-8 overflow-y-auto hidden-scrollbar">
                  {/* Placeholder PDF View */}
                  <div className="bg-white w-full max-w-xl min-h-full rounded-md shadow-md p-10 select-none">
                     <div className="h-4 w-32 bg-gray-300 rounded mb-8"></div>
                     <div className="h-8 w-64 bg-gray-300 rounded mb-6 mx-auto"></div>
                     <div className="h-3 w-full bg-gray-200 rounded mb-3"></div>
                     <div className="h-3 w-5/6 bg-gray-200 rounded mb-3"></div>
                     <div className="h-3 w-4/6 bg-gray-200 rounded mb-10"></div>
                     
                     <div className="h-40 w-full bg-gray-100 border border-gray-200 rounded mb-8 flex items-center justify-center">
                        <FileText className="w-12 h-12 text-gray-300" />
                     </div>
                     
                     <div className="h-3 w-3/4 bg-gray-200 rounded mb-3 mx-auto"></div>
                     <div className="h-3 w-1/2 bg-gray-200 rounded mb-16 mx-auto"></div>
                     
                     <div className="flex justify-between border-t border-gray-300 pt-8 mt-auto">
                        <div className="h-px w-32 bg-gray-400 rounded"></div>
                        <div className="h-px w-32 bg-gray-400 rounded"></div>
                     </div>
                  </div>
               </div>

               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
                  <button onClick={() => setShowViewDocModal(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cerrar
                  </button>
                  <button className="px-5 py-2 bg-[#11216a] text-white rounded-lg text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors flex items-center gap-2">
                     <Download className="w-4 h-4" /> Descargar
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* 13. Modal "Subir documento" */}
      {showUploadDocModal && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white">
                  <h3 className="font-bold text-gray-900 text-lg">Subir constancia</h3>
                  <button onClick={() => setShowUploadDocModal(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="p-6">
                  <div className="border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 p-8 flex flex-col items-center justify-center text-center hover:bg-gray-100 transition-colors cursor-pointer group">
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-200 shadow-sm mb-3 group-hover:scale-105 transition-transform text-[#11216a]">
                        <Upload className="w-5 h-5" />
                     </div>
                     <p className="text-sm font-bold text-gray-900 mb-1">Haz clic o arrastra un archivo</p>
                     <p className="text-[11px] text-gray-500 font-medium">Formatos permitidos: PDF. Tamaño máximo: 5MB.</p>
                     <input type="file" className="hidden" accept=".pdf" />
                  </div>
               </div>

               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button onClick={() => setShowUploadDocModal(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={() => { setShowUploadDocModal(false); setIsDocUploaded(true); showToast("Documento cargado correctamente."); }} className="px-5 py-2 bg-[#11216a] text-white rounded-lg text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors">
                     Subir documento
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* 14. Modal "Ver evaluación" */}
      {showEvalModal && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 shrink-0 z-10">
                  <div>
                     <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2"><ClipboardList className="w-5 h-5 text-gray-400" /> Encuesta de empleador</h3>
                  </div>
                  <button onClick={() => setShowEvalModal(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="p-6 overflow-y-auto hidden-scrollbar flex-1">
                  
                  <div className="grid grid-cols-3 gap-3 mb-6">
                     <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-center">
                        <p className="text-[10px] uppercase font-bold text-gray-500 mb-1 tracking-wider">Estado</p>
                        <div className="inline-flex mx-auto bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold">Completado</div>
                     </div>
                     <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-center">
                        <p className="text-[10px] uppercase font-bold text-gray-500 mb-1 tracking-wider">Horas validadas</p>
                        <div className="font-bold text-gray-900 font-mono text-sm">600 hrs</div>
                     </div>
                     <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center">
                        <p className="text-[10px] uppercase font-bold text-[#11216a] opacity-80 mb-1 tracking-wider">Calificación</p>
                        <div className="font-bold text-[#11216a] font-mono text-lg leading-none">19.00</div>
                     </div>
                  </div>

                  <h4 className="text-sm font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Evaluación por competencias</h4>
                  <div className="space-y-4 mb-6">
                     <div className="flex justify-between items-center text-sm border-b border-gray-50 overflow-hidden">
                        <span className="font-semibold text-gray-700">Desempeño general</span>
                        <div className="bg-gray-100 text-gray-800 px-3 py-1 rounded-md font-mono font-bold text-xs">19.00</div>
                     </div>
                     <div className="flex justify-between items-center text-sm border-b border-gray-50 overflow-hidden">
                        <span className="font-semibold text-gray-700">Responsabilidad y puntualidad</span>
                        <div className="bg-gray-100 text-gray-800 px-3 py-1 rounded-md font-mono font-bold text-xs">20.00</div>
                     </div>
                     <div className="flex justify-between items-center text-sm border-b border-gray-50 overflow-hidden">
                        <span className="font-semibold text-gray-700">Comunicación efectiva</span>
                        <div className="bg-gray-100 text-gray-800 px-3 py-1 rounded-md font-mono font-bold text-xs">18.00</div>
                     </div>
                     <div className="flex justify-between items-center text-sm border-b border-gray-50 overflow-hidden">
                        <span className="font-semibold text-gray-700">Cumplimiento de funciones</span>
                        <div className="bg-gray-100 text-gray-800 px-3 py-1 rounded-md font-mono font-bold text-xs">19.00</div>
                     </div>
                  </div>

                  <div>
                     <h4 className="text-sm font-bold text-gray-900 mb-3">Observaciones del empleador</h4>
                     <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm text-gray-700 italic">
                        "El alumno demostró excelente disposición para el aprendizaje, logrando integrarse rápidamente al equipo y cumpliendo satisfactoriamente todos los objetivos planteados en su plan de prácticas."
                     </div>
                  </div>
               </div>

               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end shrink-0">
                  <button onClick={() => setShowEvalModal(false)} className="px-6 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cerrar
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
}
