import React, { useState } from "react";
import {
  Settings,
  Shield,
  Mail,
  Save,
  UserX,
  AlertTriangle,
  Trash2,
  Power,
  ShieldCheck,
  CheckCircle,
  Clock,
  Key,
  Eye,
  HelpCircle,
  X,
  ToggleLeft,
  ToggleRight
} from "lucide-react";

export function ViewConfiguracion() {
  const [activeTab, setActiveTab] = useState("cuenta");
  
  // States for Email Change
  const [newEmail, setNewEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  
  // Modals
  const [isDeactivateModalOpen, setIsDeactivateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  // Toast
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleEmailChange = () => {
    if (!newEmail.trim()) {
      setEmailError("Ingresa un nuevo correo electrónico.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
      setEmailError("El correo ingresado no es válido.");
      return;
    }
    setEmailError("");
    showToast("Solicitud de cambio de correo registrada.");
    setNewEmail("");
  };

  const [privacySettings, setPrivacySettings] = useState({
    mostrarEmpresas: true,
    mostrarNetworking: true,
    cvVisible: true,
    invitaciones: true,
    linkedin: true,
    email: true,
    celular: false,
  });

  const togglePrivacy = (key: keyof typeof privacySettings) => {
    setPrivacySettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSavePrivacy = () => {
    showToast("Configuración de privacidad guardada.");
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-10 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-3 rounded-xl shadow-xl flex items-center md:gap-3 z-50 animate-in slide-in-from-bottom-5">
           <CheckCircle className="w-5 h-5 hidden md:block" />
           <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* 1. Encabezado principal */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
         <h1 className="text-2xl font-bold text-gray-900 mb-1">Configuración de Cuenta</h1>
         <p className="text-gray-500">Administra tu cuenta, contraseña y seguridad</p>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Columna Principal */}
        <div className="xl:w-2/3 space-y-6">
           
           {/* 2. Navegación interna por tabs */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab("cuenta")}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold border-b-2 transition-colors ${
                    activeTab === "cuenta"
                      ? "border-[#11216a] text-[#11216a] bg-blue-50/30"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Settings className="w-4 h-4" /> Cuenta
                </button>
                <button
                  onClick={() => setActiveTab("privacidad")}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold border-b-2 transition-colors ${
                    activeTab === "privacidad"
                      ? "border-[#11216a] text-[#11216a] bg-blue-50/30"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Shield className="w-4 h-4" /> Privacidad
                </button>
              </div>

              <div className="p-6">
                 {activeTab === "cuenta" ? (
                   <div className="space-y-8 animate-in fade-in duration-300">
                      
                      {/* 3. Sección "Cambiar correo electrónico" */}
                      <div>
                         <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
                            <Mail className="w-5 h-5 text-[#11216a]" /> Cambiar correo electrónico
                         </h3>
                         <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                            <p className="text-sm text-gray-600 mb-4 font-medium">Correo actual: <span className="text-gray-900 font-bold">andrea.castroha@usil.pe</span></p>
                            
                            <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
                               <div className="flex-1 w-full relative">
                                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Nuevo correo</label>
                                  <input 
                                    type="email" 
                                    className={`w-full bg-white border ${emailError ? 'border-red-400 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-[#11216a] focus:ring-[#11216a]'} rounded-md px-3 py-2.5 text-sm outline-none transition-all shadow-sm`}
                                    placeholder="Ingresa tu nuevo correo"
                                    value={newEmail}
                                    onChange={(e) => { setNewEmail(e.target.value); setEmailError(""); }}
                                  />
                                  {emailError && <p className="text-red-500 text-xs font-semibold mt-1.5 absolute -bottom-5 left-0">{emailError}</p>}
                               </div>
                               <button onClick={handleEmailChange} className={`w-full md:w-auto bg-[#11216a] text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-sm transition-colors shrink-0 ${emailError ? 'mt-4 md:mt-0' : ''}`}>
                                  <Save className="w-4 h-4" /> Cambiar correo
                               </button>
                            </div>
                         </div>
                      </div>

                      <hr className="border-gray-100" />

                      {/* 4. Sección "Desactivar cuenta" */}
                      <div>
                         <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
                            <UserX className="w-5 h-5 text-gray-500" /> Desactivar cuenta
                         </h3>
                         
                         <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 mb-5">
                            <h4 className="font-bold text-yellow-800 text-sm flex items-center gap-2 mb-2">
                               <AlertTriangle className="w-4 h-4" /> Antes de desactivar tu cuenta:
                            </h4>
                            <ul className="text-sm text-yellow-700 space-y-1.5 list-disc list-inside">
                               <li>No recibirás más correos y tu perfil no aparecerá en las búsquedas de candidatos.</li>
                               <li>Si ya encontraste trabajo, puedes desactivar tu cuenta para dejar de recibir notificaciones.</li>
                               <li>Esta acción es reversible. Podrás recuperar el acceso completo a tu perfil iniciando sesión nuevamente.</li>
                            </ul>
                         </div>

                         {/* 5. Formulario de desactivación */}
                         <div className="space-y-4 mb-6">
                            <div>
                               <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Motivo</label>
                               <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] shadow-sm cursor-pointer">
                                  <option value="">Motivo de desactivación</option>
                                  <option value="empleo">Encontré empleo</option>
                                  <option value="irrelevantes">No recibo ofertas relevantes</option>
                                  <option value="descanso">Estoy en un descanso laboral</option>
                                  <option value="exceso">Exceso de correos electrónicos</option>
                                  <option value="otra_plataforma">Prefiero utilizar otra plataforma</option>
                                  <option value="privacidad">Preocupaciones de privacidad</option>
                                  <option value="tecnicos">Problemas técnicos con la plataforma</option>
                                  <option value="otras">Otras razones</option>
                               </select>
                            </div>
                            <div>
                               <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Comentarios (Opcional)</label>
                               <textarea 
                                 className="w-full bg-white border border-gray-300 rounded-md px-3 py-3 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] shadow-sm min-h-[100px]"
                                 placeholder="Dinos por qué estás desactivando tu cuenta..."
                               ></textarea>
                            </div>
                         </div>

                         {/* 6. Acciones de cuenta */}
                         <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100">
                            <button onClick={() => setIsDeleteModalOpen(true)} className="w-full md:w-auto text-gray-500 hover:text-gray-700 text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors px-3 py-2 rounded-md hover:bg-gray-50">
                               <Trash2 className="w-4 h-4" /> Solicitar eliminación de cuenta
                            </button>
                            <button onClick={() => setIsDeactivateModalOpen(true)} className="w-full md:w-auto bg-red-600 text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-red-700 flex items-center justify-center gap-2 shadow-sm transition-colors">
                               <Power className="w-4 h-4" /> Desactivar cuenta
                            </button>
                         </div>
                      </div>

                   </div>
                 ) : (
                   /* 9. Tab "Privacidad" */
                   <div className="space-y-6 animate-in fade-in duration-300">
                      <div>
                         <h3 className="font-bold text-gray-900 text-lg mb-1">Privacidad</h3>
                         <p className="text-sm text-gray-500 mb-6">Configura qué información de tu perfil puede ser visible para empresas, contactos y comunidad.</p>
                      </div>

                      <div className="space-y-1">
                         <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                            <div>
                               <h4 className="font-bold text-gray-900 text-sm">Mostrar mi perfil a empresas</h4>
                               <p className="text-xs text-gray-500 mt-0.5">Permite que reclutadores te encuentren en sus búsquedas.</p>
                            </div>
                            <button onClick={() => togglePrivacy('mostrarEmpresas')} className="text-gray-400 hover:text-[#11216a] transition-colors">
                               {privacySettings.mostrarEmpresas ? <ToggleRight className="w-8 h-8 text-[#11216a]" /> : <ToggleLeft className="w-8 h-8" />}
                            </button>
                         </div>
                         <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                            <div>
                               <h4 className="font-bold text-gray-900 text-sm">Mostrar mi perfil en networking</h4>
                               <p className="text-xs text-gray-500 mt-0.5">Visible para la comunidad Alumni USIL.</p>
                            </div>
                            <button onClick={() => togglePrivacy('mostrarNetworking')} className="text-gray-400 hover:text-[#11216a] transition-colors">
                               {privacySettings.mostrarNetworking ? <ToggleRight className="w-8 h-8 text-[#11216a]" /> : <ToggleLeft className="w-8 h-8" />}
                            </button>
                         </div>
                         <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                            <div>
                               <h4 className="font-bold text-gray-900 text-sm">Permitir que empresas vean mi CV</h4>
                               <p className="text-xs text-gray-500 mt-0.5">Autoriza la descarga de tu CV adjunto.</p>
                            </div>
                            <button onClick={() => togglePrivacy('cvVisible')} className="text-gray-400 hover:text-[#11216a] transition-colors">
                               {privacySettings.cvVisible ? <ToggleRight className="w-8 h-8 text-[#11216a]" /> : <ToggleLeft className="w-8 h-8" />}
                            </button>
                         </div>
                         <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                            <div>
                               <h4 className="font-bold text-gray-900 text-sm">Permitir invitaciones a postular</h4>
                               <p className="text-xs text-gray-500 mt-0.5">Recibir mensajes directos de empresas.</p>
                            </div>
                            <button onClick={() => togglePrivacy('invitaciones')} className="text-gray-400 hover:text-[#11216a] transition-colors">
                               {privacySettings.invitaciones ? <ToggleRight className="w-8 h-8 text-[#11216a]" /> : <ToggleLeft className="w-8 h-8" />}
                            </button>
                         </div>
                         <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                            <div>
                               <h4 className="font-bold text-gray-900 text-sm">Mostrar LinkedIn</h4>
                               <p className="text-xs text-gray-500 mt-0.5">Enlace visible en tu perfil público.</p>
                            </div>
                            <button onClick={() => togglePrivacy('linkedin')} className="text-gray-400 hover:text-[#11216a] transition-colors">
                               {privacySettings.linkedin ? <ToggleRight className="w-8 h-8 text-[#11216a]" /> : <ToggleLeft className="w-8 h-8" />}
                            </button>
                         </div>
                         <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                            <div>
                               <h4 className="font-bold text-gray-900 text-sm">Mostrar correo electrónico</h4>
                               <p className="text-xs text-gray-500 mt-0.5">Visible para conexiones confirmadas.</p>
                            </div>
                            <button onClick={() => togglePrivacy('email')} className="text-gray-400 hover:text-[#11216a] transition-colors">
                               {privacySettings.email ? <ToggleRight className="w-8 h-8 text-[#11216a]" /> : <ToggleLeft className="w-8 h-8" />}
                            </button>
                         </div>
                         <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                            <div>
                               <h4 className="font-bold text-gray-900 text-sm">Mostrar número celular</h4>
                               <p className="text-xs text-gray-500 mt-0.5">Visible para conexiones confirmadas.</p>
                            </div>
                            <button onClick={() => togglePrivacy('celular')} className="text-gray-400 hover:text-[#11216a] transition-colors">
                               {privacySettings.celular ? <ToggleRight className="w-8 h-8 text-[#11216a]" /> : <ToggleLeft className="w-8 h-8" />}
                            </button>
                         </div>
                      </div>

                      <div className="pt-4 border-t border-gray-100 flex justify-end">
                         <button onClick={handleSavePrivacy} className="bg-[#11216a] text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-sm transition-colors w-full md:w-auto">
                            <Save className="w-4 h-4" /> Guardar configuración de privacidad
                         </button>
                      </div>
                   </div>
                 )}
              </div>
           </div>
        </div>

        {/* 10. Panel lateral derecho */}
        <div className="xl:w-1/3 space-y-6">
           
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <h3 className="bg-gray-50 border-b border-gray-100 px-5 py-3.5 text-sm font-bold text-gray-900 flex items-center gap-2">
                 <ShieldCheck className="w-4 h-4 text-[#11216a]" /> Estado de cuenta
              </h3>
              <div className="p-5 space-y-3">
                 <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">Cuenta activa</span>
                    <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                 </div>
                 <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">Correo verificado</span>
                    <CheckCircle className="w-4 h-4 text-green-500" />
                 </div>
                 <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">Perfil visible</span>
                    <span className="bg-blue-50 text-[#11216a] text-[10px] font-bold px-2 py-0.5 rounded border border-blue-100 uppercase tracking-wider">Activo</span>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <h3 className="bg-gray-50 border-b border-gray-100 px-5 py-3.5 text-sm font-bold text-gray-900 flex items-center gap-2">
                 <Key className="w-4 h-4 text-[#11216a]" /> Seguridad
              </h3>
              <div className="p-5 space-y-3">
                 <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Último acceso: <strong className="text-gray-900">Hoy</strong></span>
                 </div>
                 <div className="flex items-center gap-2.5">
                    <Key className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Contraseña: <strong className="text-gray-900">Actualizada</strong></span>
                 </div>
                 <div className="flex items-center gap-2.5">
                    <Shield className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Sesión activa</span>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <h3 className="bg-gray-50 border-b border-gray-100 px-5 py-3.5 text-sm font-bold text-gray-900 flex items-center gap-2">
                 <Eye className="w-4 h-4 text-[#11216a]" /> Privacidad rápida
              </h3>
              <div className="p-5 space-y-3">
                 <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Perfil visible emrpesas</span>
                    <span className="text-[#00A3E0] font-bold">{privacySettings.mostrarEmpresas ? 'Sí' : 'No'}</span>
                 </div>
                 <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Invitaciones habilitadas</span>
                    <span className="text-[#00A3E0] font-bold">{privacySettings.invitaciones ? 'Sí' : 'No'}</span>
                 </div>
                 <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Networking activo</span>
                    <span className="text-[#00A3E0] font-bold">{privacySettings.mostrarNetworking ? 'Sí' : 'No'}</span>
                 </div>
                 <button onClick={() => setActiveTab('privacidad')} className="w-full mt-2 text-xs font-semibold text-[#11216a] border border-gray-200 bg-white py-2 rounded-md hover:bg-gray-50 transition-colors shadow-sm">
                    Editar privacidad
                 </button>
              </div>
           </div>

           <div className="bg-gray-50 rounded-xl shadow-sm border border-gray-200 p-5 text-center">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm border border-gray-100">
                 <HelpCircle className="w-5 h-5 text-[#00A3E0]" />
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-2">¿Necesitas ayuda?</h4>
              <p className="text-xs text-gray-500 mb-4 px-2 tracking-wide leading-relaxed">
                 Si tienes problemas con tu cuenta, contacta al equipo de soporte de la comunidad.
              </p>
              <button className="w-full bg-white text-gray-700 border border-gray-300 py-2 rounded-md text-xs font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                 Contactar soporte
              </button>
           </div>
        </div>
      </div>

      {/* 7. Modal Confirmación desactivación */}
      {isDeactivateModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="p-6">
                  <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                     <Power className="w-7 h-7 text-red-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg text-center mb-3">¿Está seguro de desactivar su cuenta?</h3>
                  <p className="text-sm text-gray-600 text-center mb-6 leading-relaxed">
                     Tu perfil dejará de aparecer en búsquedas y dejarás de recibir notificaciones. Podrás reactivar tu cuenta más adelante iniciando sesión.
                  </p>
                  <div className="flex gap-3">
                     <button onClick={() => setIsDeactivateModalOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                        Cancelar
                     </button>
                     <button onClick={() => { setIsDeactivateModalOpen(false); showToast("Cuenta desactivada temporalmente."); }} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md text-sm font-semibold hover:bg-red-700 shadow-sm transition-colors">
                        Sí, desactivar cuenta
                     </button>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* 8. Modal Confirmación eliminación de cuenta */}
      {isDeleteModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="p-6">
                  <div className="w-14 h-14 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                     <Trash2 className="w-7 h-7 text-gray-500" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg text-center mb-3">Solicitar eliminación de cuenta</h3>
                  <p className="text-sm text-gray-600 text-center mb-5 leading-relaxed">
                     Esta solicitud será revisada antes de eliminar definitivamente tus datos de la plataforma. Esta acción es irreversible una vez procesada.
                  </p>
                  
                  <div className="mb-6">
                     <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Motivo de eliminación (Opcional)</label>
                     <textarea 
                        className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#11216a] focus:bg-white transition-colors min-h-[80px]"
                        placeholder="Dinos por qué deseas eliminar tu cuenta permanentemente..."
                     ></textarea>
                  </div>
                  
                  <div className="flex gap-3">
                     <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                        Cancelar
                     </button>
                     <button onClick={() => { setIsDeleteModalOpen(false); showToast("Solicitud de eliminación enviada."); }} className="flex-1 px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors">
                        Enviar solicitud
                     </button>
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
