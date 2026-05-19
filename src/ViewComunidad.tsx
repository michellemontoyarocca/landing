import React, { useState } from "react";
import {
  MessageSquare,
  Users,
  Search,
  Briefcase,
  Calendar,
  Image as ImageIcon,
  Video,
  Smile,
  MoreHorizontal,
  ThumbsUp,
  Share2,
  Send,
  Plus,
  Pin,
  Flag,
  Globe,
  Lock,
  ChevronLeft,
  ChevronRight,
  Link,
  Twitter,
  Linkedin,
  MessageCircle,
  Newspaper,
  User,
  X,
  FileText,
  Building,
  MapPin,
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export function ViewComunidad() {
  const [postText, setPostText] = useState("");
  const [postType, setPostType] = useState<"text" | "photo" | "video" | "event">("text");
  
  const [isLiked, setIsLiked] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<any[]>([
    { id: 1, author: "Camila Torres", time: "Hace 2 horas", text: "¡Qué gran noticia! Ahí estaremos." }
  ]);
  
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [showApplyOffer, setShowApplyOffer] = useState(false);
  const [showPublishSuccess, setShowPublishSuccess] = useState(false);
  const [showPublishDropdown, setShowPublishDropdown] = useState(false);
  
  const [toastMessage, setToastMessage] = useState("");

  const handlePost = () => {
    if (postText.trim()) {
      setPostText("");
      setPostType("text");
      setShowPublishSuccess(true);
      setTimeout(() => setShowPublishSuccess(false), 3000);
    }
  };

  const handleComment = () => {
    if (commentText.trim()) {
      setComments([...comments, { id: Date.now(), author: "Tú", time: "Ahora mismo", text: commentText }]);
      setCommentText("");
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto pb-10 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 z-50 animate-in slide-in-from-bottom-5">
           <CheckCircle className="w-5 h-5 hidden md:block" />
           <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* 1. Banner principal de comunidad */}
      <div className="relative bg-[#11216a] rounded-2xl overflow-hidden shadow-sm mb-6 flex items-center min-h-[160px] lg:min-h-[200px]">
         <div className="absolute inset-0 opacity-20">
            {/* Elementos gráficos celestes/turquesas */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#00A3E0] rounded-full blur-3xl opacity-50 mix-blend-screen"></div>
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-400 rounded-full blur-3xl opacity-30 mix-blend-screen"></div>
            <div className="absolute top-10 right-1/4 w-32 h-32 bg-[#00A3E0] rounded-full blur-2xl opacity-40 mix-blend-screen"></div>
         </div>
         <div className="relative z-10 p-8 lg:p-12 max-w-3xl">
           <h1 className="text-2xl lg:text-4xl font-bold text-white leading-tight mb-2">
             Conecta con la red oficial de alumnos y egresados de la <span className="text-[#00A3E0]">Corporación Educativa USIL</span>
           </h1>
         </div>
      </div>

      {/* 2. Layout general */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Sidebar Interno */}
        <div className="w-full lg:w-[280px] shrink-0 space-y-6">
           {/* Sidebar Card */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
             
             {/* Header del sidebar */}
             <div className="p-5 border-b border-gray-100 flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center shrink-0">
                   <Users className="w-6 h-6 text-[#11216a]" />
                </div>
                <div>
                   <h2 className="font-bold text-gray-900 leading-tight text-base">Red USIL</h2>
                   <p className="text-xs text-gray-500 font-medium">1 Publicaciones</p>
                </div>
             </div>

             {/* Menú */}
             <div className="p-3">
               <nav className="space-y-1">
                 <button className="w-full flex items-center gap-3 px-3 py-2.5 bg-blue-50/50 text-[#11216a] font-semibold rounded-md text-sm transition-colors border border-blue-100">
                    <MessageSquare className="w-4 h-4 shrink-0" /> Inicio
                 </button>
                 <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 font-medium rounded-md text-sm hover:bg-gray-50 hover:text-gray-900 transition-colors">
                    <Briefcase className="w-4 h-4 shrink-0" /> Trabajos
                 </button>
                 <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 font-medium rounded-md text-sm hover:bg-gray-50 hover:text-gray-900 transition-colors">
                    <Newspaper className="w-4 h-4 shrink-0" /> Blog
                 </button>
                 <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 font-medium rounded-md text-sm hover:bg-gray-50 hover:text-gray-900 transition-colors">
                    <Calendar className="w-4 h-4 shrink-0" /> Eventos
                 </button>
                 <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 font-medium rounded-md text-sm hover:bg-gray-50 hover:text-gray-900 transition-colors">
                    <Users className="w-4 h-4 shrink-0" /> Grupos
                 </button>
                 <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 font-medium rounded-md text-sm hover:bg-gray-50 hover:text-gray-900 transition-colors">
                    <User className="w-4 h-4 shrink-0" /> Mi perfil
                 </button>
               </nav>
             </div>
           </div>

           {/* 4. Card de Grupos */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
             <div className="p-5">
               <h3 className="font-bold text-gray-900 text-base mb-4">Grupos</h3>
               <div className="bg-gray-50 border border-gray-100 rounded-lg p-6 text-center mb-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm border border-gray-100">
                     <Users className="w-6 h-6 text-gray-400" />
                  </div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Aún no hay grupos</p>
                  <p className="text-xs text-gray-500">Inicia una nueva comunidad.</p>
               </div>
               <button onClick={() => setShowCreateGroup(true)} className="w-full bg-white border border-[#11216a] text-[#11216a] py-2 rounded-md text-sm font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                 <Plus className="w-4 h-4" /> Crear Grupo
               </button>
             </div>
           </div>
        </div>

        {/* Feed Principal */}
        <div className="flex-1 min-w-0 space-y-6">
           
           {/* 5. Compositor de publicaciones */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
              <div className="flex gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0 border border-gray-200">
                   <User className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex-1 relative">
                  <textarea
                    placeholder="¿Qué quieres compartir hoy?"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] resize-none min-h-[80px]"
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                  ></textarea>
                  <button className="absolute right-3 bottom-3 text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-200 transition-colors">
                     <Smile className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* 6. Opciones extendidas simuladas */}
              {postType === "photo" && (
                <div className="mb-4 bg-gray-50 rounded-lg border border-gray-200 p-4 animate-in fade-in zoom-in-95 duration-200">
                   <button className="w-full bg-white border border-gray-300 border-dashed rounded-lg p-6 flex flex-col items-center justify-center hover:bg-gray-50 hover:border-gray-400 transition-colors">
                      <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm font-semibold text-[#11216a]">Seleccionar imágenes</span>
                      <span className="text-xs text-gray-500 mt-1">Tamaño máximo por imagen: 2MB. Formatos: JPG, PNG</span>
                   </button>
                </div>
              )}

              {postType === "video" && (
                <div className="mb-4 bg-gray-50 rounded-lg border border-gray-200 p-4 animate-in fade-in zoom-in-95 duration-200">
                   <label className="block text-xs font-semibold text-gray-700 mb-1.5">Enlace del video</label>
                   <input type="text" placeholder="YouTube, Vimeo, TikTok, Instagram..." className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a]" />
                   <p className="text-xs text-gray-500 mt-2">Soportamos: YouTube, Vimeo, TikTok, Instagram y Facebook.</p>
                </div>
              )}

              {postType === "event" && (
                <div className="mb-4 bg-gray-50 rounded-lg border border-gray-200 p-4 animate-in fade-in zoom-in-95 duration-200 space-y-3">
                   <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nombre del evento</label>
                      <input type="text" placeholder="Ej: Webinar de empleabilidad..." className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a]" />
                   </div>
                   <div className="flex gap-3">
                     <div className="flex-1">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Fecha del evento</label>
                        <div className="relative">
                           <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                           <input type="date" className="w-full bg-white border border-gray-300 rounded-md pl-9 pr-3 py-2 text-sm outline-none focus:border-[#11216a] text-gray-600" />
                        </div>
                     </div>
                     <div className="flex-1">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Lugar del evento</label>
                        <div className="relative">
                           <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                           <input type="text" placeholder="Online o Dirección" className="w-full bg-white border border-gray-300 rounded-md pl-9 pr-3 py-2 text-sm outline-none focus:border-[#11216a]" />
                        </div>
                     </div>
                   </div>
                   <button className="w-full bg-white border border-gray-300 text-gray-700 py-1.5 rounded-md text-xs font-semibold hover:bg-gray-100 transition-colors shadow-sm mt-2">
                     Agregar evento a la publicación
                   </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
                 <div className="flex items-center gap-1">
                    <button 
                       onClick={() => setPostType(postType === "photo" ? "text" : "photo")}
                       className={`px-3 py-1.5 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors ${postType === 'photo' ? 'bg-blue-50 text-[#11216a]' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
                    >
                       <ImageIcon className="w-4 h-4 text-green-600" /> <span className="hidden sm:inline">Foto</span>
                    </button>
                    <button 
                       onClick={() => setPostType(postType === "video" ? "text" : "video")}
                       className={`px-3 py-1.5 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors ${postType === 'video' ? 'bg-blue-50 text-[#11216a]' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
                    >
                       <Video className="w-4 h-4 text-red-500" /> <span className="hidden sm:inline">Video</span>
                    </button>
                    <button 
                       onClick={() => setPostType(postType === "event" ? "text" : "event")}
                       className={`px-3 py-1.5 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors ${postType === 'event' ? 'bg-blue-50 text-[#11216a]' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
                    >
                       <Calendar className="w-4 h-4 text-orange-500" /> <span className="hidden sm:inline">Evento</span>
                    </button>
                 </div>
                 
                 <button 
                    onClick={handlePost}
                    disabled={!postText.trim() && postType === 'text'}
                    className="bg-[#11216a] text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
                 >
                   Publicar
                 </button>
              </div>

              {/* Mensaje éxito publicación */}
              {showPublishSuccess && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-2 animate-in fade-in duration-300 text-sm font-medium">
                  <CheckCircle className="w-4 h-4" /> Publicación creada correctamente.
                </div>
              )}
           </div>

           {/* 7. Feed de publicaciones -> Publicación fijada */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Header Post */}
              <div className="p-5 pb-3">
                 <div className="flex items-start justify-between">
                    <div className="flex gap-3">
                       <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center shrink-0 overflow-hidden border border-gray-100">
                          {/* Placeholder Avatar */}
                          <User className="w-6 h-6 text-gray-400" />
                       </div>
                       <div>
                          <h4 className="font-bold text-gray-900 text-[15px] hover:text-[#11216a] hover:underline cursor-pointer flex items-center gap-2">
                             Renato Casanova 
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                             <span>16-05-2025 22:59</span>
                             <span>•</span>
                             <span className="flex items-center gap-1 text-[#11216a] bg-blue-50 px-1.5 py-0.5 rounded-sm"><Pin className="w-3 h-3" fill="currentColor" /> Fijado</span>
                          </div>
                       </div>
                    </div>
                    
                    {/* Botón Mas Opciones */}
                    <div className="relative">
                      <button onClick={() => setShowPublishDropdown(!showPublishDropdown)} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
                         <MoreHorizontal className="w-5 h-5" />
                      </button>
                      {showPublishDropdown && (
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-10 py-1 animate-in fade-in zoom-in-95 duration-100">
                           <button onClick={() => { setShowReport(true); setShowPublishDropdown(false); }} className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                             <Flag className="w-4 h-4 text-red-500" /> Reportar
                           </button>
                        </div>
                      )}
                    </div>
                 </div>
              </div>

              {/* Contenido Post */}
              <div className="px-5 pb-4">
                 <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
                    🎓✨ ¡El gran día se acerca! ✨🎓<br/><br/>
                    Después de años de esfuerzo, retos y aprendizajes... nos preparamos para uno de los momentos más esperados.<br/><br/>
                    🗓️ Save the Date<br/>
                    📍 Ceremonia de Graduación USIL<br/><br/>
                    📅 Del 3 al 5 de julio<br/>
                    👉 Revisa las fechas según tu facultad.<br/><br/>
                    ¡En los siguientes días te haremos llegar más detalles de este gran evento!<br/><br/>
                    Prepárate para celebrar este logro inolvidable junto a quienes hicieron parte del camino 💙.<br/><br/>
                    💡 Recuerda que para participar en la Ceremonia de Graduación, debes haber iniciado el trámite de tu Bachiller.<br/><br/>
                    <span className="text-[#00A3E0] font-medium hover:underline cursor-pointer">#GraduaciónUSIL2025</span>
                 </p>
              </div>

              {/* 8. Galería o carrusel simulado */}
              <div className="relative bg-gray-100 flex items-center justify-center min-h-[300px] sm:min-h-[400px] border-y border-gray-100 overflow-hidden group">
                 {/* Placeholder Imagen */}
                 <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-gray-200 to-gray-100">
                    <div className="text-center">
                       <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-3" />
                       <p className="text-gray-500 font-medium text-sm">Ceremonia de Graduación USIL</p>
                    </div>
                 </div>
                 
                 {/* Controles Carrusel */}
                 <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm shadow-md rounded-full flex items-center justify-center text-gray-600 hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
                    <ChevronLeft className="w-6 h-6 ml-0.5" />
                 </button>
                 <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm shadow-md rounded-full flex items-center justify-center text-gray-600 hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
                    <ChevronRight className="w-6 h-6 mr-0.5" />
                 </button>
                 
                 {/* Indicadores */}
                 <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-white"></span>
                    <span className="w-2 h-2 rounded-full bg-white/50"></span>
                    <span className="w-2 h-2 rounded-full bg-white/50"></span>
                 </div>
              </div>

              {/* Info Acciones */}
              <div className="px-5 py-2 flex items-center justify-between text-xs font-medium text-gray-500 border-b border-gray-100">
                 <span className="flex items-center gap-1.5 hover:text-blue-600 cursor-pointer">
                    <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center"><ThumbsUp className="w-2.5 h-2.5 text-blue-600 fill-blue-600" /></div>
                    {isLiked ? '3' : '2'}
                 </span>
                 <div className="flex gap-4">
                    <span className="hover:underline cursor-pointer">{comments.length} comentarios</span>
                    <span className="hover:underline cursor-pointer">Compartir</span>
                 </div>
              </div>

              {/* 9. Botones de Acción */}
              <div className="px-4 py-2 flex items-center justify-between border-b border-gray-100">
                 <button 
                   onClick={() => setIsLiked(!isLiked)} 
                   className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md font-semibold text-sm transition-colors ${isLiked ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}
                 >
                   <ThumbsUp className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} /> Me gusta
                 </button>
                 <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-md font-semibold text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                   <MessageCircle className="w-5 h-5" /> Comentar
                 </button>
                 <div className="flex-1 relative">
                    <button 
                       onClick={() => setShowShareMenu(!showShareMenu)}
                       className="w-full flex items-center justify-center gap-2 py-2 rounded-md font-semibold text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      <Share2 className="w-5 h-5" /> Compartir
                    </button>
                    {showShareMenu && (
                       <div className="absolute bottom-full right-0 mb-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-10 py-1 animate-in fade-in zoom-in-95 duration-100 overflow-hidden">
                          <button onClick={() => { showToast("Enlace copiado."); setShowShareMenu(false); }} className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 font-medium">
                            <Link className="w-4 h-4 text-gray-400" /> Copiar link
                          </button>
                          <button className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 font-medium">
                            <MessageCircle className="w-4 h-4 text-green-500" /> Compartir en WhatsApp
                          </button>
                          <button className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 font-medium">
                            <Twitter className="w-4 h-4 text-sky-500" /> Compartir en X
                          </button>
                          <button className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 font-medium">
                            <Linkedin className="w-4 h-4 text-blue-700" /> Compartir en LinkedIn
                          </button>
                       </div>
                    )}
                 </div>
              </div>

              {/* 10. Comentarios */}
              <div className="p-4 bg-gray-50/50">
                 {/* Existing Comments */}
                 {comments.map((comment, index) => (
                    <div key={comment.id} className="flex gap-3 mb-4 last:mb-0">
                       <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center shrink-0 text-xs font-bold text-gray-600 border border-gray-200">
                          {comment.author.charAt(0)}
                       </div>
                       <div className="flex-1 bg-white border border-gray-200 rounded-2xl rounded-tl-none p-3 shadow-sm">
                          <div className="flex items-center gap-2 mb-1">
                             <span className="font-bold text-[13px] text-gray-900">{comment.author}</span>
                             <span className="text-[11px] text-gray-500">{comment.time}</span>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">{comment.text}</p>
                       </div>
                    </div>
                 ))}

                 {/* Compositor de Comentario */}
                 <div className="flex gap-3 mt-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0 border border-gray-200">
                       <User className="w-4 h-4 text-gray-500" />
                    </div>
                    <div className="flex-1 relative">
                       <input 
                         type="text" 
                         value={commentText}
                         onChange={(e) => setCommentText(e.target.value)}
                         onKeyDown={(e) => e.key === 'Enter' && handleComment()}
                         placeholder="Agrega un comentario..." 
                         className="w-full bg-white border border-gray-300 rounded-full pl-4 pr-12 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] shadow-sm"
                       />
                       <button 
                          onClick={handleComment}
                          disabled={!commentText.trim()}
                          className="absolute right-1 top-1 w-8 h-8 flex items-center justify-center rounded-full bg-[#11216a] text-white disabled:bg-gray-200 disabled:text-gray-400 transition-colors"
                        >
                          <Send className="w-3.5 h-3.5 ml-0.5" />
                       </button>
                    </div>
                 </div>
              </div>
           </div>

           {/* 11. Estado "Sin publicaciones" */}
           <div className="py-12 flex flex-col items-center justify-center text-center opacity-70">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 border border-gray-200">
                 <MessageSquare className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="font-bold text-gray-500 mb-1">Sin publicaciones</h3>
              <p className="text-sm text-gray-400">No hay publicaciones por el momento.</p>
           </div>

           {/* 12. Ofertas recomendadas */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-8">
              <div className="p-5 border-b border-gray-100 flex items-center gap-3">
                 <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center shrink-0 border border-blue-100">
                    <Briefcase className="w-4 h-4 text-[#11216a]" />
                 </div>
                 <h3 className="font-bold text-gray-900 text-base">Ofertas que podrían interesarte</h3>
              </div>
              
              <div className="p-5 space-y-4">
                 {/* Oferta 1 */}
                 <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all bg-gray-50/50 group">
                    <div className="flex gap-4">
                       <div className="w-12 h-12 bg-white rounded-lg border border-gray-200 flex items-center justify-center shrink-0 shadow-sm">
                          <Building className="w-6 h-6 text-gray-300" />
                       </div>
                       <div>
                          <h4 className="font-bold text-[#11216a] text-sm mb-1 group-hover:underline cursor-pointer line-clamp-2">PRACTICANTE DE CONTROL PÉRDIDAS – ANÁLISIS COMERCIAL</h4>
                          <p className="text-xs font-semibold text-gray-600 mb-1">LUZ DEL SUR S.A.A.</p>
                          <div className="text-[11px] text-gray-500 font-medium flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Presencial; Lima, Lima, Perú</div>
                       </div>
                    </div>
                    <button onClick={() => setShowApplyOffer(true)} className="w-full sm:w-auto px-5 py-2 bg-white border border-[#11216a] text-[#11216a] rounded-md text-xs font-bold hover:bg-blue-50 shadow-sm transition-colors shrink-0">
                       Postular
                    </button>
                 </div>

                 {/* Oferta 2 */}
                 <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all bg-gray-50/50 group">
                    <div className="flex gap-4">
                       <div className="w-12 h-12 bg-white rounded-lg border border-gray-200 flex items-center justify-center shrink-0 shadow-sm">
                          <Building className="w-6 h-6 text-gray-300" />
                       </div>
                       <div>
                          <h4 className="font-bold text-[#11216a] text-sm mb-1 group-hover:underline cursor-pointer line-clamp-2">Practicante de Tecnología</h4>
                          <p className="text-xs font-semibold text-gray-600 mb-1">CREDICORP CAPITAL SERVICIOS FINANCIEROS S.A.</p>
                          <div className="text-[11px] text-gray-500 font-medium flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Híbrida; Lima, Lima, Perú</div>
                       </div>
                    </div>
                    <button onClick={() => setShowApplyOffer(true)} className="w-full sm:w-auto px-5 py-2 bg-white border border-[#11216a] text-[#11216a] rounded-md text-xs font-bold hover:bg-blue-50 shadow-sm transition-colors shrink-0">
                       Postular
                    </button>
                 </div>

                 <button className="w-full flex items-center justify-center gap-2 py-2 mt-2 text-sm font-semibold text-[#11216a] hover:bg-blue-50 rounded-md transition-colors border border-transparent hover:border-blue-100">
                    Ver más ofertas <ArrowRight className="w-4 h-4" />
                 </button>
              </div>
           </div>

        </div>
      </div>

      {/* 13. Modal Crear Grupo */}
      {showCreateGroup && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white">
                  <h3 className="font-bold text-gray-900 text-lg">Crear Grupo</h3>
                  <button onClick={() => setShowCreateGroup(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="p-6 space-y-4">
                  <div>
                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nombre del grupo *</label>
                     <input type="text" placeholder="Ej: Alumni Emprendedores" className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a]" />
                  </div>
                  <div>
                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">Descripción</label>
                     <textarea placeholder="¿De qué trata este grupo?" className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] focus:ring-1 focus:ring-[#11216a] min-h-[80px] resize-none"></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tipo de privacidad</label>
                       <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#11216a]">
                          <option>Público</option>
                          <option>Privado</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">Área de interés principal</label>
                       <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#11216a]">
                          <option>Emprendimiento</option>
                          <option>Tecnología e Innovación</option>
                          <option>Idiomas</option>
                          <option>Marketing</option>
                          <option>Alumni general</option>
                       </select>
                    </div>
                  </div>
               </div>

               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button onClick={() => setShowCreateGroup(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={() => { setShowCreateGroup(false); showToast("Grupo creado correctamente."); }} className="px-6 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors">
                     Crear grupo
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* 15. Modal Reportar */}
      {showReport && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-auto overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-white">
                  <h3 className="font-bold text-gray-900 text-base">Reportar Publicación</h3>
                  <button onClick={() => setShowReport(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md transition-colors border border-gray-200">
                     <X className="w-4 h-4" />
                  </button>
               </div>
               <div className="p-5">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Motivo del reporte</label>
                  <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] mb-4 text-gray-700">
                     <option>Contenido inapropiado</option>
                     <option>Spam</option>
                     <option>Información incorrecta</option>
                     <option>Otro</option>
                  </select>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Comentario (opcional)</label>
                  <textarea 
                     className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-[#11216a] min-h-[80px]"
                     placeholder="Añade más detalles..."
                  ></textarea>
               </div>
               <div className="px-5 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button onClick={() => setShowReport(false)} className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-xs font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={() => { setShowReport(false); showToast("Reporte enviado."); }} className="px-4 py-2 bg-red-600 text-white rounded-md text-xs font-semibold hover:bg-red-700 shadow-sm transition-colors">
                     Enviar reporte
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* Modal Confirmación Oferta */}
      {showApplyOffer && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-auto overflow-hidden animate-in zoom-in-95 duration-200 p-6 text-center">
               <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                  <Briefcase className="w-6 h-6 text-[#11216a]" />
               </div>
               <h3 className="font-bold text-gray-900 text-lg mb-2">Redirección a Oferta</h3>
               <p className="text-sm text-gray-600 mb-6">Serás dirigido a la oferta seleccionada para continuar con tu postulación.</p>
               <div className="flex gap-3">
                  <button onClick={() => setShowApplyOffer(false)} className="flex-1 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 shadow-sm transition-colors">
                     Cancelar
                  </button>
                  <button onClick={() => setShowApplyOffer(false)} className="flex-1 px-4 py-2 bg-[#11216a] text-white rounded-md text-sm font-semibold hover:bg-opacity-90 shadow-sm transition-colors">
                     Continuar
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
}
