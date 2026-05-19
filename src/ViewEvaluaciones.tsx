import React, { useState } from "react";
import {
  Award,
  Lightbulb,
  Lock,
  List,
  Target,
  BarChart,
  ShieldCheck,
  CheckCircle,
  PlayCircle,
  User,
  ChevronRight,
  ClipboardList,
  Check,
  AlertCircle
} from "lucide-react";

export function ViewEvaluaciones() {
  const [activeTab, setActiveTab] = useState("evaluaciones");
  const [isStartModalOpen, setIsStartModalOpen] = useState(false);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [selectedEvalInfo, setSelectedEvalInfo] = useState({ name: "", desc: "", time: "" });

  const handleStart = (name: string, desc: string, time: string) => {
    setSelectedEvalInfo({ name, desc, time });
    setIsStartModalOpen(true);
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-10">
      {/* 1. Encabezado principal */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Evaluaciones laborales</h1>
        <p className="text-gray-500 mb-6">Conoce tus fortalezas y comportamientos predominantes</p>

        <div className="flex gap-4">
          <div className="bg-white px-5 py-4 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center min-w-[140px]">
            <span className="text-3xl font-extrabold text-gray-800">4</span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest mt-1">Evaluaciones</span>
          </div>
          <div className="bg-[#11216a] px-5 py-4 rounded-xl border border-blue-800 shadow-sm flex flex-col justify-center min-w-[140px] text-white">
            <span className="text-3xl font-extrabold text-[#00A3E0]">1</span>
            <span className="text-xs font-medium text-blue-100 uppercase tracking-widest mt-1 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5" /> Completada
            </span>
          </div>
        </div>
      </div>

      {/* 2. Navegación interna por tabs */}
      <div className="border-b border-gray-200 mb-6 overflow-x-auto no-scrollbar">
        <div className="flex space-x-8 min-w-max px-1">
          <button
            onClick={() => setActiveTab("evaluaciones")}
            className={`flex items-center gap-2 py-3 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === "evaluaciones"
                ? "border-[#11216a] text-[#11216a]"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <List className="w-4 h-4" /> Evaluaciones
          </button>
          <button
            onClick={() => setActiveTab("fortalezas")}
            className={`flex items-center gap-2 py-3 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === "fortalezas"
                ? "border-[#11216a] text-[#11216a]"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <Target className="w-4 h-4" /> Fortalezas
          </button>
          <button
            onClick={() => setActiveTab("disc")}
            className={`flex items-center gap-2 py-3 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === "disc"
                ? "border-[#11216a] text-[#11216a]"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <BarChart className="w-4 h-4" /> DISC
          </button>
          <button
            onClick={() => setActiveTab("autorizaciones")}
            className={`flex items-center gap-2 py-3 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === "autorizaciones"
                ? "border-[#11216a] text-[#11216a]"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Autorizaciones
          </button>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* ========================================== */}
        {/* COLUMNA PRINCIPAL (70%)                    */}
        {/* ========================================== */}
        <div className="xl:w-2/3 space-y-6">
          {activeTab === "evaluaciones" && (
            <div className="animate-in fade-in duration-300 space-y-6">
              {/* 3. Bloque informativo */}
              <div className="bg-[#f8fafd] border border-blue-100 rounded-xl p-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-blue-50 flex items-center justify-center text-[#00A3E0] shrink-0">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[#11216a] font-bold text-sm mb-2 leading-relaxed">
                      Aumente su autoconocimiento a través de 4 evaluaciones que le permitirán tomar conciencia de sus fortalezas y comportamientos predominantes en ciertos entornos.
                    </p>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                      De esta manera, podrá elaborar un currículum más coherente con su perfil y contar con más información para desempeñarse con seguridad en una entrevista.
                    </p>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-500 bg-white px-2.5 py-1.5 rounded-md border border-gray-200 w-fit">
                      <Lock className="w-3.5 h-3.5 text-gray-400" /> Los resultados serán visibles únicamente para usted.
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Sección "Evaluaciones disponibles" */}
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  Evaluaciones Disponibles
                  <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md text-xs font-bold border border-gray-200">4</span>
                </h2>
                
                {/* 5. Diseño de cards (Grilla 2 cols desktop, 1 móvil) */}
                <div className="grid md:grid-cols-2 gap-4">
                  
                  {/* Card 1: Fortalezas */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col hover:border-gray-300 transition-colors">
                    <div className="flex justify-between items-start mb-3 border-b border-gray-100 pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 bg-blue-50 rounded-lg text-[#00A3E0]">
                          <Target className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm">Evaluación de Fortalezas</h3>
                      </div>
                      <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 border border-green-200 px-2 py-1 rounded">
                        <CheckCircle className="w-3 h-3" /> Completada
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 flex-1 mb-4 leading-relaxed">
                      Te invitamos a evaluar y conocer tus fortalezas.
                    </p>
                    <div className="bg-gray-50 rounded-lg p-3 mb-4 flex items-center justify-between border border-gray-100">
                      <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Puntaje</span>
                      <span className="text-sm font-bold text-[#11216a]">Inspector</span>
                    </div>
                    <button 
                      onClick={() => setIsResultModalOpen(true)}
                      className="w-full bg-white border border-[#11216a] text-[#11216a] py-2 rounded-md text-sm font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Ver resultados
                    </button>
                  </div>

                  {/* Card 2: DISC */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col hover:border-gray-300 transition-colors">
                    <div className="flex justify-between items-start mb-3 border-b border-gray-100 pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 bg-blue-50 rounded-lg text-[#00A3E0]">
                          <BarChart className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm">DISC</h3>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 border border-gray-200 px-2 py-1 rounded">
                        Pendiente
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 flex-1 mb-4 leading-relaxed">
                      Conoce tus comportamientos predominantes en ciertos entornos.
                    </p>
                    <div className="mt-auto">
                      <button 
                        onClick={() => handleStart("DISC", "Conoce tus comportamientos predominantes en ciertos entornos.", "15 - 20 min")}
                        className="w-full bg-[#11216a] text-white py-2 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <PlayCircle className="w-4 h-4" /> Comenzar
                      </button>
                    </div>
                  </div>

                  {/* Card 3: Big Five */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col hover:border-gray-300 transition-colors">
                    <div className="flex justify-between items-start mb-3 border-b border-gray-100 pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 bg-blue-50 rounded-lg text-[#00A3E0]">
                          <ClipboardList className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm line-clamp-1 w-[130px]" title="Personalidad Big Five (IPIP-NEO-120)">
                          Personalidad Big Five (IPIP-NEO-120)
                        </h3>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 border border-gray-200 px-2 py-1 rounded">
                        Pendiente
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 flex-1 mb-4 leading-relaxed">
                      Evalúa 5 dimensiones de personalidad y ayuda a reconocer fortalezas individuales para distintos contextos profesionales.
                    </p>
                    <div className="mt-auto">
                      <button 
                        onClick={() => handleStart("Personalidad Big Five (IPIP-NEO-120)", "Evalúa 5 dimensiones de personalidad.", "25 - 30 min")}
                        className="w-full bg-[#11216a] text-white py-2 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <PlayCircle className="w-4 h-4" /> Comenzar
                      </button>
                    </div>
                  </div>

                  {/* Card 4: RIASEC */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col hover:border-gray-300 transition-colors">
                    <div className="flex justify-between items-start mb-3 border-b border-gray-100 pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 bg-blue-50 rounded-lg text-[#00A3E0]">
                          <Lightbulb className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm line-clamp-1 w-[130px]" title="Intereses Vocacionales (RIASEC)">
                          Intereses Vocacionales (RIASEC)
                        </h3>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 border border-gray-200 px-2 py-1 rounded">
                        Pendiente
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 flex-1 mb-4 leading-relaxed">
                      Identifica tus intereses profesionales para orientar mejor tus decisiones de carrera.
                    </p>
                    <div className="mt-auto">
                      <button 
                        onClick={() => handleStart("Intereses Vocacionales (RIASEC)", "Identifica tus intereses profesionales.", "20 - 25 min")}
                        className="w-full bg-[#11216a] text-white py-2 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <PlayCircle className="w-4 h-4" /> Comenzar
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {activeTab === "fortalezas" && (
            <div className="animate-in fade-in duration-300 bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-h-[300px] flex flex-col items-center justify-center text-center">
              <Target className="w-12 h-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Resumen de Fortalezas</h3>
              <p className="text-sm text-gray-500 max-w-sm mb-4">
                Has completado la evaluación de Fortalezas. Tu comportamiento predominante es "Inspector", caracterizado por la atención al detalle y el orden.
              </p>
              <button onClick={() => setIsResultModalOpen(true)} className="text-[#00A3E0] hover:text-[#11216a] text-sm font-semibold transition-colors">
                Ver detalle completo &rarr;
              </button>
            </div>
          )}

          {activeTab === "disc" && (
            <div className="animate-in fade-in duration-300 bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-h-[300px] flex flex-col items-center justify-center text-center">
              <BarChart className="w-12 h-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Aún no has completado DISC</h3>
              <p className="text-sm text-gray-500 max-w-sm mb-6">
                Completa esta evaluación para conocer tu estilo de comportamiento en el entorno laboral.
              </p>
              <button 
                onClick={() => handleStart("DISC", "Conoce tus comportamientos predominantes en ciertos entornos.", "15 - 20 min")}
                className="bg-[#11216a] text-white px-6 py-2 rounded-md text-sm font-semibold shadow-sm hover:bg-opacity-90 transition-colors"
               >
                Comenzar DISC
              </button>
            </div>
          )}

          {activeTab === "autorizaciones" && (
            <div className="animate-in fade-in duration-300 bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-h-[300px]">
              <h3 className="bg-gray-50 border-b border-gray-100 -mx-6 -mt-6 px-6 py-4 rounded-t-xl text-sm font-bold text-gray-900 flex items-center gap-2 mb-6">
                 <ShieldCheck className="w-5 h-5 text-[#00A3E0]" /> Privacidad y Compartición
              </h3>
              <div className="flex items-start gap-4">
                <input type="checkbox" className="mt-1 w-4 h-4 text-[#11216a] rounded focus:ring-[#11216a] border-gray-300" />
                <div>
                   <p className="text-sm font-bold text-gray-900">Autorizo a las empresas a ver mis resultados.</p>
                   <p className="text-xs text-gray-500 mt-1 leading-relaxed max-w-md">Si marcas esta opción, las empresas donde postules podrán ver el resultado de tus evaluaciones, lo cual puede destacar tu perfil. Si la desmarcas, solo tú podrás verlos.</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button className="bg-white border border-[#11216a] text-[#11216a] px-5 py-2 rounded-md text-sm font-semibold hover:bg-gray-50 transition-colors">
                  Guardar configuración
                </button>
              </div>
            </div>
          )}

        </div>

        {/* ========================================== */}
        {/* COLUMNA LATERAL PERFIL (30%)               */}
        {/* ========================================== */}
        <div className="xl:w-1/3 space-y-4">
          
          {/* Card Perfil */}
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

          {/* Card Resumen de Evaluaciones */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <h3 className="bg-gray-50 border-b border-gray-100 px-4 py-3 text-sm font-semibold text-gray-800 flex items-center gap-2">
              <BarChart className="w-4 h-4 text-[#11216a]" /> Resumen de evaluaciones
            </h3>
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Evaluaciones disponibles</span>
                <span className="font-bold text-gray-900">4</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600 flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500" /> Completadas</span>
                <span className="font-bold text-green-700">1</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5 text-gray-400" /> Pendientes</span>
                <span className="font-bold text-gray-900">3</span>
              </div>
              <div className="pt-3 border-t border-gray-100 mt-2">
                <p className="text-[11px] text-gray-500 uppercase font-semibold mb-1">Última completada</p>
                <p className="text-sm font-bold text-[#11216a]">Evaluación de Fortalezas</p>
              </div>
            </div>
          </div>

          {/* Card Recomendación */}
          <div className="bg-white rounded-xl shadow-sm border border-[#11216a] overflow-hidden">
             <div className="p-5">
               <h4 className="flex items-center gap-2 font-bold text-[#11216a] text-sm mb-2">
                 <Lightbulb className="w-4 h-4 text-[#00A3E0]" /> Recomendación
               </h4>
               <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                 Completa <strong>DISC</strong> y <strong>RIASEC</strong> para mejorar la precisión de tus recomendaciones laborales y destacar más.
               </p>
               <button className="w-full border border-[#11216a] text-[#11216a] py-2 rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors">
                 Continuar evaluaciones
               </button>
             </div>
          </div>

          {/* Card Privacidad */}
          <div className="bg-gray-50 rounded-xl shadow-sm border border-gray-200 overflow-hidden px-4 py-4 flex gap-3">
             <Lock className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
             <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
               Tus resultados son privados y solo tú puedes verlos, salvo que autorices compartirlos desde la pestaña <em>Autorizaciones</em>.
             </p>
          </div>

          {/* Chips ilustrativos */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="bg-white border border-gray-200 text-gray-500 px-2 py-1 rounded text-[10px] font-semibold flex items-center gap-1"><Check className="w-3 h-3 text-[#00A3E0]"/> Autoconocimiento</span>
            <span className="bg-white border border-gray-200 text-gray-500 px-2 py-1 rounded text-[10px] font-semibold flex items-center gap-1"><Check className="w-3 h-3 text-[#00A3E0]"/> CV más coherente</span>
            <span className="bg-white border border-gray-200 text-gray-500 px-2 py-1 rounded text-[10px] font-semibold flex items-center gap-1"><Check className="w-3 h-3 text-[#00A3E0]"/> Preparación entrevistas</span>
          </div>

        </div>
      </div>

      {/* Modal Simulado "Comenzar" */}
      {isStartModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
             <div className="p-6">
                <div className="w-12 h-12 bg-blue-50 text-[#00A3E0] rounded-xl flex items-center justify-center mb-4">
                  <PlayCircle className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{selectedEvalInfo.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{selectedEvalInfo.desc}</p>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 flex justify-between items-center text-sm mb-6">
                  <span className="text-gray-500 font-medium">Tiempo estimado</span>
                  <span className="font-bold text-gray-900">{selectedEvalInfo.time}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <button onClick={() => setIsStartModalOpen(false)} className="w-full bg-[#11216a] text-white py-2.5 rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm flex items-center justify-center gap-2">
                    Iniciar evaluación <ChevronRight className="w-4 h-4" />
                  </button>
                  <button onClick={() => setIsStartModalOpen(false)} className="w-full bg-white border border-gray-300 text-gray-700 py-2.5 rounded-md text-sm font-medium hover:bg-gray-50 shadow-sm">
                    Cancelar
                  </button>
                </div>
             </div>
           </div>
        </div>
      )}

      {/* Modal Simulado "Ver resultados" */}
      {isResultModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                 <h3 className="font-bold text-gray-900 flex items-center gap-2"><Target className="w-5 h-5 text-[#00A3E0]"/> Resultados de Fortalezas</h3>
              </div>
              <div className="p-6">
                 <div className="text-center mb-6">
                   <p className="text-sm font-semibold uppercase text-gray-500 tracking-wider mb-1">Tu perfil es</p>
                   <h2 className="text-3xl font-extrabold text-[#11216a]">Inspector</h2>
                 </div>
                 <div className="space-y-4">
                   <div>
                     <h4 className="font-bold text-sm text-gray-900 mb-1">Interpretación</h4>
                     <p className="text-sm text-gray-600 leading-relaxed">
                       Las personas con perfil Inspector se caracterizan por su atención al detalle, sentido del orden y su enfoque en el cumplimiento de normas. Son metódicos en su trabajo.
                     </p>
                   </div>
                   <div>
                     <h4 className="font-bold text-sm text-gray-900 mb-1">Tips para tu CV</h4>
                     <p className="text-sm text-gray-600 leading-relaxed">
                       Destaca tu capacidad de organización, control de calidad y precisión en tareas complejas.
                     </p>
                   </div>
                 </div>
              </div>
              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
                 <button onClick={() => setIsResultModalOpen(false)} className="w-full bg-white border border-gray-300 text-gray-700 py-2 rounded-md text-sm font-semibold hover:bg-gray-100 shadow-sm">
                    Cerrar
                 </button>
              </div>
           </div>
        </div>
      )}

    </div>
  );
}
