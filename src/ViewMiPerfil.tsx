import React, { useState } from "react";
import {
  Camera,
  Download,
  ShieldCheck,
  CheckCircle,
  Wand2,
  FileText,
  ChevronRight,
  Edit2,
  Plus,
  Briefcase,
  GraduationCap,
  Award,
  Globe,
  Settings,
  Star,
  Check,
  X,
  Building,
  Calendar,
  Clock,
  MapPin
} from "lucide-react";

export function ViewMiPerfil() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<string | null>(null);

  const openModal = (type: string) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalType(null);
  };

  const handleSimulatedSave = (e: React.MouseEvent) => {
    e.preventDefault();
    closeModal();
    // Simulate save functionality
    alert("Guardado correctamente (simulación)");
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const completionItems = [
    { label: 'Info', id: 'info_section' },
    { label: 'Presentación', id: 'presentacion_section' },
    { label: 'Experiencia', id: 'experiencia_section' },
    { label: 'Educación', id: 'educacion_section' },
    { label: 'Skills', id: 'skills_section' },
    { label: 'Idiomas', id: 'idiomas_section' },
    { label: 'Test', id: 'test_section' },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto pb-10 space-y-6">
      {/* 1. Hero superior del perfil */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative">
        <div className="h-40 bg-gradient-to-r from-[#11216a] to-[#00A3E0]" />
        
        <div className="px-6 md:px-10 pb-8 flex flex-col md:flex-row items-start md:items-end gap-6 relative">
          <div className="relative -mt-16 z-10 shrink-0">
            <div className="w-32 h-32 bg-white rounded-xl border-4 border-white shadow-md flex items-center justify-center text-4xl font-bold text-gray-400 overflow-hidden relative group">
              <span className="bg-gray-100 w-full h-full flex items-center justify-center">AC</span>
              <button onClick={() => openModal('foto')} className="absolute inset-0 bg-black/40 hidden flex-col items-center justify-center text-white text-xs font-semibold group-hover:flex transition-all">
                 <Camera className="w-5 h-5 mb-1" /> Cambiar
              </button>
            </div>
          </div>
          
          <div className="flex-1 mt-2 md:mt-0">
            <h1 className="text-2xl font-bold text-gray-900 leading-tight">Andrea Castro Haro</h1>
            <p className="text-gray-600 font-medium text-sm mt-1">Business, San Ignacio University Miami (Egresado) 2024</p>
            <p className="text-gray-500 text-xs mt-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Lima, Lima, Perú
            </p>
          </div>
          
          <div className="shrink-0 mt-4 md:mt-0 w-full md:w-auto">
             <button onClick={() => openModal('cv')} className="w-full md:w-auto  bg-[#11216a] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2 shadow-sm">
                <Download className="w-4 h-4" /> Descargar CV (Perfil)
             </button>
          </div>
        </div>
      </div>

      {/* 2. Estado de avance del perfil */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row gap-6 items-center">
         <div className="relative w-20 h-20 shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
              <circle cx="18" cy="18" r="16" fill="none" className="stroke-gray-100" strokeWidth="3" />
              <circle cx="18" cy="18" r="16" fill="none" className="stroke-green-500" strokeWidth="3" strokeDasharray="100 100" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-bold text-gray-900 text-sm">
               100%
            </div>
         </div>
         <div className="flex-1 text-center md:text-left">
            <h3 className="font-bold text-gray-900 text-lg flex items-center justify-center md:justify-start gap-2">
               Perfil completo <CheckCircle className="w-5 h-5 text-green-500" />
            </h3>
            <p className="text-gray-500 text-sm mt-1 mb-4">Tu perfil está listo para postular a ofertas laborales</p>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
               {completionItems.map(item => (
                 <button 
                   key={item.label} 
                   onClick={() => scrollToSection(item.id)}
                   className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-50 border border-green-100 rounded-md text-[11px] font-semibold text-green-700 hover:bg-green-100 transition-colors cursor-pointer"
                 >
                    <Check className="w-3 h-3" /> {item.label}
                 </button>
               ))}
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Main Column */}
         <div className="lg:col-span-2 space-y-6">
            
            {/* 4. Presentación */}
            <section id="presentacion_section" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative group scroll-mt-24">
               <button onClick={() => openModal('presentacion')} className="absolute top-6 right-6 p-1.5 text-gray-400 hover:text-[#11216a] hover:bg-gray-50 rounded-md transition-colors opacity-0 group-hover:opacity-100">
                  <Edit2 className="w-4 h-4" />
               </button>
               <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">Presentación</h3>
               <p className="text-sm text-gray-600 leading-relaxed text-justify">
                  Egresada de la carrera de Ingeniería Informática y de Sistemas por la Universidad San Ignacio de Loyola, con doble grado en Business por San Ignacio University. Experiencia en atención al cliente, administración, gestión de proyectos, consultoría y soporte en Tecnologías de la Información. Manejo herramientas como Power BI, SQL, Odoo, MS Office y lenguajes de programación como Python. Destacada por mi pensamiento analítico, iniciativa, creatividad, capacidad de adaptación y liderazgo, con habilidades para trabajar en equipo o liderarlo, incluso bajo presión. Interesada en aportar valor a proyectos de transformación digital y tecnología aplicada a la gestión empresarial.
               </p>
            </section>

            {/* 5. Información General */}
            <section id="info_section" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative group scroll-mt-24">
               <button onClick={() => openModal('info')} className="absolute top-6 right-6 p-1.5 text-gray-400 hover:text-[#11216a] hover:bg-gray-50 rounded-md transition-colors opacity-0 group-hover:opacity-100">
                  <Edit2 className="w-4 h-4" />
               </button>
               <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">Información General</h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6 text-sm">
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Nombre completo</span> <span className="font-medium text-gray-900">Andrea Castro Haro</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Correo electrónico</span> <span className="font-medium text-gray-900">andrea.castroha@usil.pe</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Fecha de nacimiento</span> <span className="font-medium text-gray-900">17 de Feb, 1999</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">DNI N°</span> <span className="font-medium text-gray-900">71713953</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Género</span> <span className="font-medium text-gray-900">Femenino</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Nacionalidad</span> <span className="font-medium text-gray-900">Perú</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Ubicación</span> <span className="font-medium text-gray-900">Lima, Lima, Perú</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Dirección</span> <span className="font-medium text-gray-900">Av. Javier Prado Este 6597 - La Molina</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Estado civil</span> <span className="font-medium text-gray-900">Soltero/a</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Teléfono fijo</span> <span className="font-medium text-gray-900">+51970919293</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Celular</span> <span className="font-medium text-gray-900">+51970919293</span></div>
                  <div><span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">LinkedIn</span> <a href="#" className="font-medium text-[#11216a] hover:underline truncate block">http://linkedin.com/in/andrea-castro-haro</a></div>
               </div>
               <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                  <button onClick={() => openModal('info')} className="text-xs font-semibold text-[#11216a] bg-blue-50 px-3 py-1.5 rounded-md hover:bg-blue-100 transition-colors">Completar perfil</button>
               </div>
            </section>

            {/* 8. Experiencia Laboral */}
            <section id="experiencia_section" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 scroll-mt-24">
               <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg">Experiencia Laboral</h3>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                     <button className="px-3 py-1.5 border border-gray-200 text-gray-600 rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors flex items-center gap-1.5 bg-white shadow-sm flex-1 sm:flex-none justify-center">
                        <Briefcase className="w-3.5 h-3.5" /> Emprendimiento
                     </button>
                     <button className="px-3 py-1.5 border border-gray-200 text-gray-600 rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors flex items-center gap-1.5 bg-white shadow-sm shrink-0">
                        Años exp.
                     </button>
                     <button onClick={() => openModal('experiencia')} className="px-3 py-1.5 bg-[#11216a] text-white rounded-md text-xs font-semibold hover:bg-opacity-90 transition-colors flex items-center gap-1.5 shadow-sm shrink-0">
                        <Plus className="w-3.5 h-3.5" /> Agregar
                     </button>
                  </div>
               </div>
               
               <div className="bg-gray-50 p-4 rounded-xl mb-6 flex flex-col md:flex-row gap-4 justify-between border border-gray-100">
                  <div>
                     <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Años de experiencia</span>
                     <span className="font-bold text-gray-900">1 año</span>
                  </div>
                  <div className="md:text-right">
                     <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Emprendimiento</span>
                     <span className="font-medium text-gray-900 text-sm">Sí · Turismo, Restaurantes y Entretenimiento</span>
                  </div>
               </div>

               <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                  {/* Exp A */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-blue-100 text-[#11216a] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl bg-white border border-gray-100 shadow-sm relative hover:border-[#11216a]/20 transition-colors">
                       <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openModal('experiencia')} className="p-1 text-gray-400 hover:text-[#11216a] bg-gray-50 rounded"><Edit2 className="w-3.5 h-3.5" /></button>
                          <button className="p-1 text-gray-400 hover:text-red-600 bg-gray-50 rounded"><X className="w-3.5 h-3.5" /></button>
                       </div>
                       <div className="flex items-center justify-between mb-2">
                           <span className="bg-blue-50 text-[#11216a] px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Práctica</span>
                           <label className="flex items-center cursor-pointer">
                              <span className="text-[10px] font-semibold text-gray-500 mr-2">Mostrar en CV</span>
                              <div className="relative">
                                <input type="checkbox" className="sr-only" defaultChecked />
                                <div className="block bg-green-500 w-8 h-4 rounded-full"></div>
                                <div className="dot absolute left-1 top-1 bg-white w-2 h-2 rounded-full transition transform translate-x-4"></div>
                              </div>
                           </label>
                       </div>
                       <h4 className="font-bold text-gray-900 text-sm">Junior Achievement Internacional – Perú</h4>
                       <p className="text-[#00A3E0] font-semibold text-sm mb-1">Practicante en el Área de Transformación Digital</p>
                       <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-2 font-medium">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Oct 2024 - Actual</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 1 año, 7 meses</span>
                       </div>
                       <p className="text-xs text-gray-500 mb-2 font-medium">Área: Informática · Practicante / Pasante</p>
                       <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">Diseño y desarrollo de sistemas, optimización de procesos tecnológicos, seguridad informática y soporte a usuarios.</p>
                    </div>
                  </div>

                  {/* Exp B */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-100 text-gray-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl bg-white border border-gray-100 shadow-sm relative hover:border-[#11216a]/20 transition-colors">
                       <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openModal('experiencia')} className="p-1 text-gray-400 hover:text-[#11216a] bg-gray-50 rounded"><Edit2 className="w-3.5 h-3.5" /></button>
                          <button className="p-1 text-gray-400 hover:text-red-600 bg-gray-50 rounded"><X className="w-3.5 h-3.5" /></button>
                       </div>
                       <div className="flex items-center justify-end mb-2">
                           <label className="flex items-center cursor-pointer">
                              <span className="text-[10px] font-semibold text-gray-500 mr-2">Mostrar en CV</span>
                              <div className="relative">
                                <input type="checkbox" className="sr-only" defaultChecked />
                                <div className="block bg-green-500 w-8 h-4 rounded-full"></div>
                                <div className="dot absolute left-1 top-1 bg-white w-2 h-2 rounded-full transition transform translate-x-4"></div>
                              </div>
                           </label>
                       </div>
                       <h4 className="font-bold text-gray-900 text-sm">Devad Happy Family S.A.C.</h4>
                       <p className="text-[#11216a] font-semibold text-sm mb-1">Administradora</p>
                       <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-2 font-medium">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Jun 2020 - Dic 2024</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 4 años, 6 meses</span>
                       </div>
                       <p className="text-xs text-gray-500 mb-2 font-medium">Área: Administración · Administrativo</p>
                       <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">Atención al cliente, gestión de personal, inventarios, proveedores y caja.</p>
                    </div>
                  </div>

                  {/* Exp C */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-100 text-gray-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl bg-white border border-gray-100 shadow-sm relative hover:border-[#11216a]/20 transition-colors">
                       <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openModal('experiencia')} className="p-1 text-gray-400 hover:text-[#11216a] bg-gray-50 rounded"><Edit2 className="w-3.5 h-3.5" /></button>
                          <button className="p-1 text-gray-400 hover:text-red-600 bg-gray-50 rounded"><X className="w-3.5 h-3.5" /></button>
                       </div>
                       <div className="flex items-center justify-end mb-2">
                           <label className="flex items-center cursor-pointer">
                              <span className="text-[10px] font-semibold text-gray-500 mr-2">Mostrar en CV</span>
                              <div className="relative">
                                <input type="checkbox" className="sr-only" defaultChecked />
                                <div className="block bg-green-500 w-8 h-4 rounded-full"></div>
                                <div className="dot absolute left-1 top-1 bg-white w-2 h-2 rounded-full transition transform translate-x-4"></div>
                              </div>
                           </label>
                       </div>
                       <h4 className="font-bold text-gray-900 text-sm">Walt Disney World Parks and Resorts</h4>
                       <p className="text-[#11216a] font-semibold text-sm mb-1">Atención al cliente</p>
                       <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-2 font-medium">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Dic 2022 - Mar 2023</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 3 meses</span>
                       </div>
                       <p className="text-xs text-gray-500 mb-2 font-medium">Área: Servicio al Cliente · Practicante / Pasante</p>
                       <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">Quick Service Food and Beverage FOH y reconocimiento Five Keys Performance.</p>
                    </div>
                  </div>

                  {/* Exp D */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-100 text-gray-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl bg-white border border-gray-100 shadow-sm relative hover:border-[#11216a]/20 transition-colors">
                       <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openModal('experiencia')} className="p-1 text-gray-400 hover:text-[#11216a] bg-gray-50 rounded"><Edit2 className="w-3.5 h-3.5" /></button>
                          <button className="p-1 text-gray-400 hover:text-red-600 bg-gray-50 rounded"><X className="w-3.5 h-3.5" /></button>
                       </div>
                       <div className="flex items-center justify-end mb-2">
                           <label className="flex items-center cursor-pointer">
                              <span className="text-[10px] font-semibold text-gray-500 mr-2">Mostrar en CV</span>
                              <div className="relative">
                                <input type="checkbox" className="sr-only" defaultChecked />
                                <div className="block bg-green-500 w-8 h-4 rounded-full"></div>
                                <div className="dot absolute left-1 top-1 bg-white w-2 h-2 rounded-full transition transform translate-x-4"></div>
                              </div>
                           </label>
                       </div>
                       <h4 className="font-bold text-gray-900 text-sm">Devad Happy Family S.A.C.</h4>
                       <p className="text-[#11216a] font-semibold text-sm mb-1">Soporte TI</p>
                       <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-2 font-medium">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Nov 2019 - May 2020</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 7 meses</span>
                       </div>
                       <p className="text-xs text-gray-500 mb-2 font-medium">Área: Informática · Técnico</p>
                       <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">Soporte técnico, mantenimiento de equipos y redes.</p>
                    </div>
                  </div>
               </div>
            </section>

            {/* 9. Formación Académica */}
            <section id="educacion_section" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 scroll-mt-24">
               <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg mb-6">Formación Académica</h3>
               
               <div className="bg-gray-50 p-4 rounded-xl mb-6 flex flex-col md:flex-row md:items-center gap-4 justify-between border border-gray-100">
                  <div>
                     <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Nivel educacional más alto</span>
                     <span className="font-bold text-gray-900 flex items-center gap-2">Universitaria <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Completa</span></span>
                  </div>
               </div>

               <div className="space-y-6 lg:space-y-8">
                  {/* Posgrados */}
                  <div>
                     <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
                        <h4 className="font-bold text-sm text-gray-800 uppercase tracking-wider">Posgrados</h4>
                        <button onClick={() => openModal('educacion')} className="text-[#11216a] hover:text-opacity-80 p-1"><Plus className="w-4 h-4" /></button>
                     </div>
                     <div className="pl-4 border-l-2 border-gray-100 relative group pb-4">
                        <div className="absolute w-2 h-2 bg-gray-300 rounded-full -left-[5px] top-1.5"></div>
                        <div className="absolute top-0 right-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button onClick={() => openModal('educacion')} className="p-1 text-gray-400 hover:text-[#11216a]"><Edit2 className="w-3.5 h-3.5" /></button>
                           <button className="p-1 text-gray-400 hover:text-red-600"><X className="w-3.5 h-3.5" /></button>
                        </div>
                        <h5 className="font-bold text-gray-900 text-sm">Ninguno por el momento, Perú</h5>
                        <p className="text-[#00A3E0] font-semibold text-sm mb-1">Ninguno Por el Momento - Postítulo/Ingeniería y tecnología</p>
                        <p className="text-xs text-gray-500 font-medium">2024 - 2025</p>
                     </div>
                  </div>

                  {/* Carreras */}
                  <div>
                     <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
                        <h4 className="font-bold text-sm text-gray-800 uppercase tracking-wider">Carreras</h4>
                        <button onClick={() => openModal('educacion')} className="text-[#11216a] hover:text-opacity-80 p-1"><Plus className="w-4 h-4" /></button>
                     </div>
                     <div className="space-y-6">
                        <div className="pl-4 border-l-2 border-[#11216a] relative group">
                           <div className="absolute w-2.5 h-2.5 bg-[#11216a] rounded-full -left-[5.5px] top-1.5 ring-2 ring-white"></div>
                           <div className="absolute top-0 right-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => openModal('educacion')} className="p-1 text-gray-400 hover:text-[#11216a]"><Edit2 className="w-3.5 h-3.5" /></button>
                              <button className="p-1 text-gray-400 hover:text-red-600"><X className="w-3.5 h-3.5" /></button>
                           </div>
                           <h5 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                              Universidad San Ignacio De Loyola, Perú
                              <ShieldCheck className="w-4 h-4 text-green-500" />
                           </h5>
                           <p className="text-[#11216a] font-semibold text-sm mb-1">Ingeniería informática y de sistemas</p>
                           <p className="text-xs font-semibold text-blue-600 bg-blue-50 inline-block px-2 py-0.5 rounded border border-blue-100">Estado: Estudiante</p>
                        </div>

                        <div className="pl-4 border-l-2 border-gray-100 relative group">
                           <div className="absolute w-2 h-2 bg-gray-300 rounded-full -left-[5px] top-1.5"></div>
                           <div className="absolute top-0 right-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => openModal('educacion')} className="p-1 text-gray-400 hover:text-[#11216a]"><Edit2 className="w-3.5 h-3.5" /></button>
                              <button className="p-1 text-gray-400 hover:text-red-600"><X className="w-3.5 h-3.5" /></button>
                           </div>
                           <h5 className="font-bold text-gray-900 text-sm">San Ignacio University Miami</h5>
                           <p className="text-gray-700 font-semibold text-sm mb-1">Business</p>
                           <div className="flex gap-3 text-xs text-gray-500 font-medium">
                              <span>Mar 2018 - Dic 2024</span>
                              <span>• Egresado</span>
                           </div>
                        </div>

                         <div className="pl-4 border-l-2 border-gray-100 relative group">
                           <div className="absolute w-2 h-2 bg-gray-300 rounded-full -left-[5px] top-1.5"></div>
                           <div className="absolute top-0 right-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => openModal('educacion')} className="p-1 text-gray-400 hover:text-[#11216a]"><Edit2 className="w-3.5 h-3.5" /></button>
                              <button className="p-1 text-gray-400 hover:text-red-600"><X className="w-3.5 h-3.5" /></button>
                           </div>
                           <h5 className="font-bold text-gray-900 text-sm">Universidad San Ignacio de Loyola - La Molina, Perú</h5>
                           <p className="text-gray-700 font-semibold text-sm mb-1">Ingeniería Informática y de Sistemas</p>
                           <div className="flex gap-3 text-xs text-gray-500 font-medium">
                              <span>Mar 2018 - Dic 2024</span>
                              <span>• Egresado</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Educación primaria... */}
                  <div>
                     <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
                        <h4 className="font-bold text-sm text-gray-800 uppercase tracking-wider">Educación primaria y secundaria</h4>
                        <button onClick={() => openModal('educacion')} className="text-[#11216a] hover:text-opacity-80 p-1"><Plus className="w-4 h-4" /></button>
                     </div>
                     <div className="pl-4 border-l-2 border-gray-100 relative group pb-2">
                        <div className="absolute w-2 h-2 bg-gray-300 rounded-full -left-[5px] top-1.5"></div>
                        <div className="absolute top-0 right-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button onClick={() => openModal('educacion')} className="p-1 text-gray-400 hover:text-[#11216a]"><Edit2 className="w-3.5 h-3.5" /></button>
                           <button className="p-1 text-gray-400 hover:text-red-600"><X className="w-3.5 h-3.5" /></button>
                        </div>
                        <h5 className="font-bold text-gray-900 text-sm">Colegio San Agustin</h5>
                        <p className="text-gray-700 font-semibold text-sm mb-1">Educación primaria y secundaria</p>
                        <div className="flex gap-3 text-xs text-gray-500 font-medium">
                           <span>2005 - 2015</span>
                           <span>• Jauja, Perú</span>
                        </div>
                     </div>
                  </div>
               </div>
            </section>

         </div>

         {/* Sidebar Column */}
         <div className="space-y-6">
            
            {/* 3. Tu Kit Profesional */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="p-5 border-b border-gray-100 bg-gray-50">
                  <h3 className="font-bold text-gray-900 text-base">Tu Kit Profesional</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Herramientas para potenciar tu perfil</p>
               </div>
               
               <div className="p-5 space-y-4">
                  {/* A. Analiza tu CV */}
                  <div className="bg-gradient-to-br from-[#11216a] to-[#00A3E0] rounded-xl p-5 text-white shadow-md relative overflow-hidden group">
                     <Wand2 className="absolute -right-4 -bottom-4 w-24 h-24 text-white opacity-10 group-hover:scale-110 transition-transform" />
                     <div className="flex justify-between items-start mb-3 relative z-10">
                        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                           <Wand2 className="w-4 h-4 text-white" />
                        </div>
                        <span className="bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded backdrop-blur-sm">Recomendado</span>
                     </div>
                     <h4 className="font-bold text-base mb-2 relative z-10">Analiza tu CV con IA</h4>
                     <p className="text-white/80 text-xs mb-4 leading-relaxed relative z-10">
                        Obtén un análisis completo de tu perfil. Descubre fortalezas, áreas de mejora y recomendaciones.
                     </p>
                     <button onClick={() => openModal('ia')} className="w-full bg-white text-[#11216a] text-xs font-bold py-2 rounded-lg shadow-sm hover:bg-gray-50 transition-colors relative z-10">
                        Analizar mi CV
                     </button>
                  </div>

                  {/* B. CV Adjunto */}
                  <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                     <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 shrink-0">
                           <FileText className="w-5 h-5" />
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-900 text-sm">CV Adjunto</h4>
                           <span className="inline-block mt-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Subido</span>
                           <p className="text-[10px] text-gray-500 mt-1">Tu archivo PDF subido manualmente</p>
                        </div>
                     </div>
                     <div className="space-y-2">
                        <button onClick={() => openModal('ia')} className="w-full text-xs font-semibold text-[#11216a] border border-[#11216a]/20 bg-white py-1.5 rounded-md hover:bg-blue-50 transition-colors">Analizar</button>
                        <button onClick={() => openModal('autocompletar')} className="w-full text-xs font-semibold text-[#11216a] border border-[#11216a]/20 bg-white py-1.5 rounded-md hover:bg-blue-50 transition-colors">Autocompletar desde PDF</button>
                        <div className="flex gap-2">
                           <button className="flex-1 text-[10px] font-semibold text-gray-600 bg-white border border-gray-200 py-1.5 rounded-md hover:bg-gray-100 transition-colors">Descargar</button>
                           <button onClick={() => openModal('cv')} className="flex-1 text-[10px] font-semibold text-gray-600 bg-white border border-gray-200 py-1.5 rounded-md hover:bg-gray-100 transition-colors">Cambiar</button>
                           <button className="text-[10px] font-semibold text-red-600 bg-white border border-red-200 px-3 py-1.5 rounded-md hover:bg-red-50 transition-colors">Eliminar</button>
                        </div>
                     </div>
                  </div>

                  {/* C. Acceso destacado */}
                  <div id="test_section" className="border border-gray-200 rounded-xl p-4 hover:border-[#00A3E0]/50 transition-colors cursor-pointer group scroll-mt-24">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-blue-50 text-[#11216a] flex items-center justify-center">
                              <Award className="w-4 h-4" />
                           </div>
                           <div>
                              <h4 className="font-bold text-gray-900 text-sm">Evaluaciones Laborales</h4>
                              <p className="text-[10px] text-gray-500">Tests de competencias y habilidades</p>
                           </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#00A3E0] transition-colors" />
                     </div>
                  </div>
               </div>
            </div>

            {/* 6. Preferencias Laborales */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 relative group">
               <button onClick={() => openModal('preferencias')} className="absolute top-5 right-5 text-xs font-semibold text-[#11216a] hover:underline opacity-0 group-hover:opacity-100 transition-opacity">Modificar</button>
               <h3 className="font-bold text-gray-900 flex items-center gap-2 text-base mb-4">Preferencias Laborales</h3>
               
               <div className="space-y-4">
                  <div>
                     <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Estado de búsqueda</span>
                     <span className="text-sm font-semibold text-gray-900 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md inline-block">Buscando trabajo activamente</span>
                  </div>
                  <div>
                     <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Intereses</span>
                     <div className="flex flex-wrap gap-2">
                        <span className="bg-blue-50 text-[#11216a] px-2.5 py-1 rounded-md text-xs font-semibold border border-blue-100">Ofertas laborales</span>
                        <span className="bg-blue-50 text-[#11216a] px-2.5 py-1 rounded-md text-xs font-semibold border border-blue-100">Prácticas</span>
                        <span className="bg-blue-50 text-[#11216a] px-2.5 py-1 rounded-md text-xs font-semibold border border-blue-100">Ofertas para estudiantes</span>
                     </div>
                  </div>
                  <div>
                     <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Expectativa salarial</span>
                     <span className="text-sm font-semibold text-gray-900">S/ 3,000</span>
                  </div>
               </div>
            </div>

            {/* 7. Inclusión Laboral */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 relative group">
               <button onClick={() => openModal('inclusion')} className="absolute top-5 right-5 text-xs font-semibold text-[#11216a] hover:underline opacity-0 group-hover:opacity-100 transition-opacity">Editar</button>
               <h3 className="font-bold text-gray-900 flex items-center gap-2 text-base mb-3">Inclusión Laboral</h3>
               <div>
                  <span className="block text-xs font-medium text-gray-600 mb-1">¿Tienes alguna discapacidad?</span>
                  <span className="text-sm font-bold text-gray-900">No</span>
               </div>
            </div>

            {/* 11. Habilidades */}
            <div id="skills_section" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 relative group scroll-mt-24">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 text-base">Habilidades</h3>
                  <button onClick={() => openModal('habilidad')} className="text-[#11216a] hover:bg-blue-50 p-1.5 rounded transition-colors"><Plus className="w-4 h-4" /></button>
               </div>
               <div className="flex flex-wrap gap-2">
                  <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-gray-200 flex items-center gap-1.5 group/chip">
                     Excel (intermedio) <button className="text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-gray-200 flex items-center gap-1.5">
                     SQL (intermedio) <button className="text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-gray-200 flex items-center gap-1.5">
                     Python (básico) <button className="text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-gray-200 flex items-center gap-1.5">
                     Odoo (intermedio) <button className="text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-gray-200 flex items-center gap-1.5">
                     Power BI (intermedio) <button className="text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-gray-200 flex items-center gap-1.5">
                     Salesforce (intermedio) <button className="text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-gray-200 flex items-center gap-1.5">
                     Scrum (intermedio) <button className="text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-semibold border border-gray-200 flex items-center gap-1.5">
                     Microsoft Word (intermedio) <button className="text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                  </span>
               </div>
            </div>

            {/* 12. Idiomas */}
            <div id="idiomas_section" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 relative group scroll-mt-24">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 text-base">Idiomas</h3>
                  <button onClick={() => openModal('idioma')} className="text-[#11216a] hover:bg-blue-50 p-1.5 rounded transition-colors"><Plus className="w-4 h-4" /></button>
               </div>
               <div className="flex flex-wrap gap-2">
                  <span className="bg-sky-50 text-[#00A3E0] px-3 py-1.5 rounded-md text-xs font-bold border border-[#00A3E0]/20 flex items-center gap-2">
                     Inglés (avanzado) <button className="text-[#00A3E0]/60 hover:text-red-500"><X className="w-3.5 h-3.5" /></button>
                  </span>
               </div>
            </div>

            {/* 10. Información adicional (Resumen vertical para sidebar) */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 relative group">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 text-base">Cursos y Otros</h3>
                  <button onClick={() => openModal('adicional')} className="text-[#11216a] hover:bg-blue-50 p-1.5 rounded transition-colors"><Plus className="w-4 h-4" /></button>
               </div>
               
               <div className="space-y-4">
                  <div className="relative pl-3 border-l-2 border-[#11216a]">
                     <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Cursos / Certificaciones (2023 - 2025)</h4>
                     <ul className="text-xs text-gray-700 space-y-1 font-medium">
                        <li>• Excel, SQL, Python, ODOO, Power BI</li>
                        <li>• Salesforce Trailhead</li>
                        <li>• Duolingo English Test</li>
                        <li>• Scrum Fundamentals Certified</li>
                     </ul>
                  </div>
                  <div className="relative pl-3 border-l-2 border-[#00A3E0]">
                     <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Seminarios y Otros (2018 - 2025)</h4>
                     <ul className="text-xs text-gray-700 space-y-1 font-medium">
                        <li>• MS Project, Excel, PowerPoint, Word</li>
                        <li>• Congreso Internacional Marketing USIL</li>
                        <li>• Congreso Internacional TI USIL</li>
                        <li>• Curso intensivo de Adobe Photoshop</li>
                     </ul>
                  </div>
               </div>
            </div>

         </div>
      </div>

      {/* 13. Modales Simulados */}
      {isModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 shrink-0">
                  <h3 className="font-bold text-gray-900 text-lg capitalize flex items-center gap-2">
                     {modalType === 'ia' ? <Wand2 className="w-5 h-5 text-[#11216a]" /> : <Edit2 className="w-5 h-5 text-[#11216a]" />}
                     {modalType === 'presentacion' ? 'Editar Presentación' : 
                      modalType === 'ia' ? 'Análisis con Inteligencia Artificial' : 
                      modalType === 'autocompletar' ? 'Procesando PDF...' : 
                      `Editar ${modalType}`}
                  </h3>
                  <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 p-1 bg-white border border-gray-200 rounded-md shadow-sm transition-colors">
                     <X className="w-4 h-4" />
                  </button>
               </div>
               
               <div className="p-6 overflow-y-auto flex-1 space-y-4">
                  {modalType === 'ia' && (
                     <div className="text-center py-6">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-blue-100">
                           <Wand2 className="w-8 h-8 text-[#11216a] animate-pulse" />
                        </div>
                        <h4 className="font-bold text-gray-900 text-lg mb-2">Simulación de Análisis</h4>
                        <p className="text-sm text-gray-500 mb-6">En la versión real, aquí se mostraría el reporte generado por la IA sobre tu currículum, destacando fortalezas y áreas de mejora.</p>
                     </div>
                  )}
                  {modalType === 'autocompletar' && (
                     <div className="text-center py-6">
                        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-green-100">
                           <FileText className="w-8 h-8 text-green-600 animate-bounce" />
                        </div>
                        <h4 className="font-bold text-gray-900 text-lg mb-2">Simulación de Procesamiento</h4>
                        <p className="text-sm text-gray-500 mb-6">En la versión real, el sistema leería tu PDF e intentaría llenar todos los campos de tu perfil automáticamente.</p>
                     </div>
                  )}
                  {(modalType !== 'ia' && modalType !== 'autocompletar') && (
                     <>
                        <p className="text-sm text-gray-500 mb-4">Esta es una vista simulada para el prototipo. Los datos ingresados aquí no se guardarán en la base de datos real.</p>
                        <div>
                           <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Campo de ejemplo 1</label>
                           <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a]" defaultValue="Valor actual" />
                        </div>
                        {modalType === 'presentacion' && (
                           <div>
                              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Texto</label>
                              <textarea className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] h-32" defaultValue="Egresada de la carrera de Ingeniería..."></textarea>
                           </div>
                        )}
                     </>
                  )}
               </div>

               <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 shrink-0">
                  <button onClick={closeModal} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={handleSimulatedSave} className="px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors">
                     {modalType === 'ia' ? 'Continuar' : 'Guardar cambios'}
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
}
