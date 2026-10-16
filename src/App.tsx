import React, { useState } from "react";
import {
  User,
  Briefcase,
  Globe,
  Users,
  MessageSquare,
  Award,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Search,
  Bell,
  Menu,
  X,
  Settings,
  FileText,
  Activity,
  Mail,
  Link as LinkIcon,
  MapPin,
  Clock,
  Building,
} from "lucide-react";
import { ViewPortafolio } from "./ViewPortafolio";
import { ViewEvaluaciones } from "./ViewEvaluaciones";
import { ViewPostulaciones } from "./ViewPostulaciones";
import { ViewNetworking } from "./ViewNetworking";
import { ViewNetworkingGeneral } from "./ViewNetworkingGeneral";
import { ViewMiPerfil } from "./ViewMiPerfil";

import { ViewConfiguracion } from "./ViewConfiguracion";
import { ViewOfertasExclusivas } from "./ViewOfertasExclusivas";
import { ViewOfertasEnLaRed } from "./ViewOfertasEnLaRed";

import { ViewComunidad } from "./ViewComunidad";
import { ViewEmbajadores } from "./ViewEmbajadores";
import { ViewValidacionPracticas } from "./ViewValidacionesPracticas";

// --- Theme Colors ---
// Azul Marino: text-blue-900, bg-blue-900 (Tailwind blue-900 is #1e3a8a, let's use it or a custom hex)
// Turquesa: text-cyan-500, bg-cyan-500

// --- Mock Data ---
const OPORTUNIDADES_MOCK = [
  {
    id: 1,
    title: "Analista de Datos Senior",
    company: "Interbank",
    location: "Lima, Perú - Híbrido",
    type: "Full-time",
    match: "95%",
  },
  {
    id: 2,
    title: "UX/UI Designer",
    company: "BCP",
    location: "Remoto",
    type: "Full-time",
    match: "88%",
  },
  {
    id: 3,
    title: "Especialista en Marketing Digital",
    company: "Alicorp",
    location: "Lima, Perú - Presencial",
    type: "Part-time",
    match: "75%",
  },
];

const EVALUACIONES_MOCK = [
  {
    id: 1,
    title: "Test de Competencias Blandas",
    status: "Completado",
    score: "Alto",
    date: "12/05/2026",
  },
  {
    id: 2,
    title: "Evaluación de Inglés Avanzado",
    status: "Pendiente",
    score: "-",
    date: "-",
  },
  {
    id: 3,
    title: "Test de Ajuste Cultural",
    status: "Completado",
    score: "Sobresaliente",
    date: "01/04/2026",
  },
];

// --- Navegación pública Aliados USIL ---

type PublicMenuItem = {
  label: string;
  href: string;
};

type PublicMenuGroup = {
  label: string;
  items: PublicMenuItem[];
};

const PUBLIC_MENU: PublicMenuGroup[] = [
  {
    label: "Corporación Educativa USIL",
    items: [
      { label: "Corporación Educativa USIL", href: "/quienes-somos" },
      { label: "San Ignacio de Recalde", href: "/page/san-ignacio-de-recalde" },
      { label: "Trabaja en USIL", href: "/page/trabaja-en-usil" },
      { label: "Docente practitioner USIL", href: "/page/docente-practitioner" },
      { label: "Club Empresarial USIL", href: "/page/club-empresarial-usil" },
      { label: "Proveedor USIL", href: "/page/proveedor-usil" },
    ],
  },
  {
    label: "USIL tu puente al mundo",
    items: [
      { label: "Hello USIL", href: "/page/hello" },
      { label: "Red Alumni en el mundo", href: "/page/red-alumni-en-el-mundo" },
      { label: "Empleabilidad Global", href: "/page/empleabilidad-global" },
      { label: "Networking", href: "/community/networking" },
      { label: "Comunidad", href: "/wall/comunidad" },
      { label: "Embajadores", href: "/embajadores/embajadores" },
    ],
  },
  {
    label: "Aliados USIL",
    items: [
      { label: "Nuestra propuesta de valor", href: "/page/nuestra-propuesta-de-valor" },
      { label: "¿Quiénes son Aliados USIL?", href: "/page/quienes-son-usuarios" },
      { label: "Comunidad de beneficios modo USIL", href: "/page/comunidad-de-beneficios-modo-usil" },
      { label: "Manual de Usuario", href: "/page/manual-de-usuario" },
    ],
  },
  {
    label: "Destaca en el mercado laboral",
    items: [
      { label: "San Ignacio University", href: "/page/san-ignacio-university" },
      { label: "Escuela de Posgrado USIL", href: "/page/escuela-de-posgrado-usil" },
      { label: "Educación Continua", href: "/page/educacion-continua" },
      { label: "Bolsa de trabajo", href: "/bolsa-de-trabajo" },
      { label: "Instituto de emprendedores USIL", href: "/page/instituto-de-emprendedores-usil" },
    ],
  },
];

function PublicDropdown({ group }: { group: PublicMenuGroup; key?: React.Key }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        className={`flex items-center gap-1 px-3 py-3 text-sm font-semibold transition-colors ${
          isOpen
            ? "bg-cyan-500 text-white"
            : "text-[#2f3747] hover:bg-slate-50 hover:text-[#11216a]"
        }`}
        aria-expanded={isOpen}
      >
        {group.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-[90] w-72 overflow-hidden rounded-b-md bg-white py-2 shadow-xl ring-1 ring-black/5">
          {group.items.map((item) => (
            <a
              key={`${group.label}-${item.href}`}
              href={item.href}
              className="block px-6 py-2.5 text-sm font-medium text-[#24336f] hover:bg-gray-50 hover:text-cyan-600"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function AlumniButtonLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex h-full w-12 shrink-0 items-center justify-center bg-white ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="h-[88%] w-[88%]"
        role="img"
      >
        <rect width="120" height="120" rx="12" fill="#ffffff" />
        <text x="41" y="31" fill="#20145f" fontSize="25" fontWeight="900" fontFamily="Arial, sans-serif">A</text>
        <rect x="70" y="23" width="18" height="7" rx="3.5" fill="#f58220" />
        <rect x="94" y="17" width="7" height="22" rx="3.5" fill="#e5252a" />
        <rect x="105" y="17" width="7" height="22" rx="3.5" fill="#00a651" />
        <text x="35" y="63" fill="#20145f" fontSize="25" fontWeight="900" fontFamily="Arial, sans-serif">LUM</text>
        <rect x="32" y="70" width="8" height="24" rx="4" fill="#ffd600" />
        <text x="53" y="91" fill="#20145f" fontSize="25" fontWeight="900" fontFamily="Arial, sans-serif">NI</text>
        <rect x="91" y="79" width="21" height="8" rx="4" fill="#e5252a" />
        <rect x="46" y="96" width="39" height="18" rx="5" fill="#11216a" />
        <text x="52" y="110" fill="#ffffff" fontSize="14" fontWeight="900" fontFamily="Georgia, serif">USIL</text>
      </svg>
    </span>
  );
}

function MobilePublicMenu({
  onNavigatePortal,
}: {
  onNavigatePortal: () => void;
}) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <div className="border-t border-white/10 bg-[#11216a] px-5 py-4 xl:hidden">
      <div className="space-y-1">
        {PUBLIC_MENU.map((group) => {
          const isOpen = openGroup === group.label;
          return (
            <div key={group.label}>
              <button
                type="button"
                onClick={() => setOpenGroup(isOpen ? null : group.label)}
                className="flex w-full items-center justify-between py-3 text-left text-sm font-semibold uppercase text-white"
              >
                {group.label}
                <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>

              {isOpen && (
                <div className="mb-2 ml-3 border-l border-white/15 pl-4">
                  {group.items.map((item) => (
                    <a
                      key={`${group.label}-mobile-${item.href}`}
                      href={item.href}
                      className="block py-2 text-sm text-white/80 hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={onNavigatePortal}
          className="flex h-14 w-full items-center justify-between overflow-hidden rounded-lg bg-white/10 pl-3 text-sm font-bold text-white hover:bg-white/15"
        >
          <span>Accede a tu portal Alumni</span>
          <AlumniButtonLogo className="rounded-r-lg" />
        </button>
      </div>
    </div>
  );
}

// --- Components ---

function Header({
  onMenuToggle,
  isPortalActive,
  onNavigatePortal,
  onNavigateHome,
}: {
  onMenuToggle: () => void;
  isPortalActive: boolean;
  onNavigatePortal: () => void;
  onNavigateHome: () => void;
}) {
  const [isPublicMenuOpen, setIsPublicMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[80] shrink-0 border-b border-slate-200 bg-white text-[#11216a] shadow-sm">
      <div className="flex min-h-[78px] items-center justify-between gap-5 px-5 lg:px-8">
        <div className="flex items-center gap-4">
          {isPortalActive && (
            <button
              type="button"
              onClick={onMenuToggle}
              className="rounded-md p-2 text-[#11216a] hover:bg-slate-100 lg:hidden"
              aria-label="Abrir menú del portal"
            >
              <Menu className="h-6 w-6" />
            </button>
          )}

          <button
            type="button"
            className="flex items-center gap-2"
            onClick={onNavigateHome}
            aria-label="Ir al inicio de Aliados USIL"
          >
            <span className="text-2xl font-extrabold tracking-tight text-[#11216a]">
              ALIADOS <span className="text-[#00A3E0]">USIL</span>
            </span>
          </button>
        </div>

        <nav className="hidden items-center xl:flex" aria-label="Menú público Aliados USIL">
          {PUBLIC_MENU.map((group) => (
            <PublicDropdown key={group.label} group={group} />
          ))}
        </nav>

        <div className="hidden items-center gap-5 xl:flex">
          <button
            type="button"
            onClick={onNavigatePortal}
            className={`flex h-12 items-center gap-3 overflow-hidden rounded-lg border pl-5 pr-0 text-sm font-bold transition-colors ${
              isPortalActive
                ? "border-[#11216a] bg-[#11216a] text-white"
                : "border-[#11216a] text-[#11216a] hover:bg-[#11216a] hover:text-white"
            }`}
          >
            <span>Accede a tu portal Alumni</span>
            <AlumniButtonLogo className="rounded-r-md border-l border-[#11216a]/10" />
          </button>
          <button className="relative border-l border-slate-200 pl-5 text-slate-400 hover:text-[#11216a]" aria-label="Notificaciones">
            <span className="absolute right-0 top-0 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
            <Bell className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00A3E0] text-sm font-extrabold text-white"
            aria-label="Perfil de usuario"
          >
            JS
          </button>
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          <button className="relative hidden text-slate-400 hover:text-[#11216a] sm:block" aria-label="Notificaciones">
            <span className="absolute right-0 top-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            <Bell className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => setIsPublicMenuOpen((value) => !value)}
            className="rounded-lg border border-[#11216a]/30 p-2.5 text-[#11216a] hover:bg-slate-100"
            aria-label="Alternar menú público"
            aria-expanded={isPublicMenuOpen}
          >
            {isPublicMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00A3E0] text-sm font-extrabold text-white"
            aria-label="Perfil de usuario"
          >
            JS
          </button>
        </div>
      </div>

      {isPublicMenuOpen && <MobilePublicMenu onNavigatePortal={onNavigatePortal} />}
    </header>
  );
}

function ViewHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 border-b border-gray-200 pb-5">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <p className="text-gray-500 mt-1">{description}</p>
    </div>
  );
}

function ViewHomeMock({ onExplore, onMarketplace }: { onExplore: () => void; onMarketplace: () => void }) {
  return (
    <div className="flex-1 overflow-y-auto bg-[#F9FAFB] flex flex-col">
      <div className="w-full relative min-h-[520px] flex items-center justify-center text-white py-24 px-8 text-center overflow-hidden bg-[radial-gradient(circle_at_75%_20%,#19a8cb_0%,#17297b_35%,#0c174e_78%)]">
        <div aria-hidden="true" className="absolute -right-24 -top-44 h-[570px] w-[570px] rounded-full border border-white/15" />
        <div aria-hidden="true" className="absolute -right-5 -top-24 h-[410px] w-[410px] rounded-full border border-white/15" />
        <div aria-hidden="true" className="absolute bottom-10 left-10 h-24 w-24 rotate-12 rounded-3xl border border-cyan-300/30" />
        <div className="relative z-20 max-w-4xl mx-auto flex flex-col items-center justify-center w-full h-full">
          <span className="mb-6 rounded-full border border-cyan-200/50 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em]">Conexiones que abren caminos</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Bienvenido a Aliados USIL
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-10">
            Encuentra eventos, oportunidades del mercado y accesos institucionales para potenciar tu desarrollo profesional y conectar con la corporación educativa.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <button onClick={onExplore} className="bg-cyan-400 text-[#0c174e] px-8 py-3 rounded-full font-bold hover:bg-cyan-300 transition-colors">
                Explorar comunidad
             </button>
             <button onClick={onMarketplace} className="bg-white/10 backdrop-blur-sm text-white px-8 py-3 rounded-full font-bold border border-white/30 hover:bg-white/20 transition-colors">
                Ver oportunidades
             </button>
          </div>
        </div>
      </div>
      
      <div className="p-8 max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 -mt-10 relative z-20">
        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 flex flex-col justify-between items-start h-64">
           <div className="w-12 h-12 bg-blue-50 text-[#11216a] rounded-xl flex items-center justify-center mb-4">
              <Activity className="w-6 h-6" />
           </div>
           <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Eventos y webinars</h3>
              <p className="text-gray-500 text-sm">Participa en eventos exclusivos, transmisiones en vivo y amplía tu perspectiva.</p>
           </div>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 flex flex-col justify-between items-start h-64">
           <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
              <Globe className="w-6 h-6" />
           </div>
           <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Marketplace</h3>
              <p className="text-gray-500 text-sm">Ofertas y beneficios especiales de empresas y negocios creados por nuestra comunidad.</p>
           </div>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 flex flex-col justify-between items-start h-64">
           <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
              <LinkIcon className="w-6 h-6" />
           </div>
           <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Accesos Institucionales</h3>
              <p className="text-gray-500 text-sm">Alumni, Empleabilidad, Internacional, Modo USIL, Sostenibilidad, entre otros.</p>
           </div>
        </div>
      </div>
    </div>
  );
}

// -- Views --

function ViewEvaluacionesOld() {
  return (
    <div className="animate-in fade-in duration-300">
      <ViewHeader
        title="Evaluaciones Laborales"
        description="Mide tus competencias y destaca tu perfil frente a las empresas."
      />

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 text-left">
          <div className="h-12 w-12 bg-blue-50 text-usil-navy rounded-xl flex items-center justify-center flex-shrink-0">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">
              Nivel de empleabilidad
            </h3>
            <p className="text-xl font-bold text-usil-cyan">Alto</p>
            <span className="text-xs text-gray-500">
              Top 15% de tu promoción
            </span>
          </div>
        </div>
      </div>

      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
        Tus evaluaciones
      </h3>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Evaluación
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Resultado
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acción
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {EVALUACIONES_MOCK.map((evaluacion) => (
              <tr key={evaluacion.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">
                    {evaluacion.title}
                  </div>
                  <div className="text-sm text-gray-500">
                    {evaluacion.date !== "-"
                      ? `Completado el ${evaluacion.date}`
                      : "Aún no iniciado"}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${evaluacion.status === "Completado" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
                  >
                    {evaluacion.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {evaluacion.score}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  {evaluacion.status === "Completado" ? (
                    <button className="text-usil-cyan hover:underline font-bold text-sm">
                      Ver reporte
                    </button>
                  ) : (
                    <button className="text-usil-navy hover:underline font-bold text-sm">
                      Iniciar test
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ViewOfertas() {
  return (
    <div className="animate-in fade-in duration-300">
      <ViewHeader
        title="Ofertas Exclusivas"
        description="Oportunidades laborales publicadas especialmente para la comunidad USIL."
      />

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cargo o palabra clave"
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full appearance-none outline-none focus:ring-2 focus:ring-usil-cyan transition-all border-none"
          />
        </div>
        <button className="bg-usil-navy text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors">
          Buscar
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {OPORTUNIDADES_MOCK.map((oferta) => (
          <div
            key={oferta.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-usil-cyan transition-colors p-5 flex flex-col h-full cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Building className="h-6 w-6 text-usil-navy" />
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700">
                {oferta.match} Match
              </span>
            </div>
            <h3 className="font-bold text-gray-900 leading-tight mb-1">
              {oferta.title}
            </h3>
            <p className="text-gray-500 text-xs mb-4">{oferta.company}</p>

            <div className="mt-auto space-x-2">
              <span className="inline-flex text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded">
                {oferta.type}
              </span>
              <span className="inline-flex text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded">
                {oferta.location.split(" - ")[1] || "Presencial"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ViewGeneric({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: any;
}) {
  return (
    <div className="animate-in fade-in duration-300">
      <ViewHeader title={title} description={description} />
      <div className="bg-white rounded-2xl border border-gray-100 p-12 flex flex-col items-center justify-center text-center shadow-sm">
        <div className="h-20 w-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <Icon className="h-10 w-10 text-usil-cyan" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Módulo en construcción
        </h3>
        <p className="text-gray-500 max-w-md">
          Esta vista es parte del prototipo. Aquí se mostrará la interfaz
          correspondiente a la sección de <strong>{title.toLowerCase()}</strong>
          .
        </p>
      </div>
    </div>
  );
}

// --- Main App ---

type ViewId =
  | "perfil"
  | "evaluaciones"
  | "portafolio"
  | "postulaciones"
  | "actividad"
  | "invitaciones"
  | "networking_personal"
  | "configuracion"
  | "ofertas_exclusivas"
  | "ofertas_red"
  | "networking_general"
  | "comunidad"
  | "embajadores"
  | "validacion";

export default function App() {
  const [isPortalActive, setIsPortalActive] = useState(false);
  const [currentView, setCurrentView] = useState<ViewId>("perfil");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleNavigatePortal = () => {
    setIsPortalActive(true);
    setCurrentView("perfil");
    setIsProfileOpen(true);
  };

  const openPortalView = (view: ViewId) => {
    setIsPortalActive(true);
    setCurrentView(view);
    setIsSidebarOpen(false);
  };

  const handleNavigateHome = () => {
    setIsPortalActive(false);
  };

  const handleNavClick = (viewId: ViewId) => {
    setCurrentView(viewId);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false); // Close sidebar on mobile after click
    }
  };

  const navItemClass = (active: boolean) =>
    `flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
      active
        ? "bg-white/10 text-white"
        : "text-white/80 hover:bg-white/5 hover:text-white"
    }`;

  const subNavItemClass = (active: boolean) =>
    `block px-3 py-1.5 text-[13px] transition-colors rounded-md cursor-pointer ${
      active
        ? "text-white font-bold bg-white/10"
        : "text-white/70 hover:text-white hover:bg-white/5"
    }`;

  const renderContent = () => {
    switch (currentView) {
      case "perfil":
        return <ViewMiPerfil />;
      case "evaluaciones":
        return <ViewEvaluaciones />;
      case "ofertas_exclusivas":
        return <ViewOfertasExclusivas />;
      case "portafolio":
        return <ViewPortafolio />;
      case "postulaciones":
      case "actividad":
      case "invitaciones":
        return <ViewPostulaciones currentTab={currentView} setCurrentTab={setCurrentView} />;
      case "networking_personal":
        return <ViewNetworking />;
      case "configuracion":
        return <ViewConfiguracion />;
      case "ofertas_red":
        return <ViewOfertasEnLaRed />;
      case "networking_general":
        return <ViewNetworkingGeneral onNavigate={handleNavClick} />;
      case "comunidad":
        return <ViewComunidad />;
      case "embajadores":
        return <ViewEmbajadores />;
      case "validacion":
        return <ViewValidacionPracticas />;
      default:
        return <ViewMiPerfil />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] font-sans flex flex-col overflow-hidden">
      <div className="bg-[#08113d] px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-cyan-100">Prototipo de interfaz · Contenido y perfiles de demostración</div>
      <Header
        onMenuToggle={toggleSidebar}
        isPortalActive={isPortalActive}
        onNavigatePortal={handleNavigatePortal}
        onNavigateHome={handleNavigateHome}
      />

      <div className="flex flex-1 overflow-hidden">
        {!isPortalActive ? (
          <ViewHomeMock onExplore={() => openPortalView("comunidad")} onMarketplace={() => openPortalView("ofertas_red")} />
        ) : (
          <>
            {/* Sidebar Overlay (Mobile) */}
            {isSidebarOpen && (
              <div
                className="fixed inset-0 bg-black/20 z-40 lg:hidden"
                onClick={() => setIsSidebarOpen(false)}
              />
            )}

            {/* Sidebar */}
            <aside
              className={`
              fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#11216a] transform transition-transform duration-200 ease-in-out lg:translate-x-0 overflow-y-auto flex flex-col shrink-0 border-r border-[#11216a] shadow-xl
              ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            `}
            >
              <div className="p-4 flex items-center justify-between lg:hidden mb-2 border-b border-white/10">
                <span className="font-bold text-white">Menú Portal</span>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="text-white/50 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 pb-2 hidden lg:block">
                 <h2 className="text-white font-bold text-lg leading-tight">Portal Alumni & Empleabilidad</h2>
                 <p className="text-cyan-400 text-xs font-bold uppercase tracking-wider mt-1">USIL</p>
              </div>

              <div className="p-4 overflow-y-auto flex-1 font-sans">
                <nav className="space-y-1.5">
                  {/* Perfil (Collapsible) */}
                  <div className="mb-3 border-b border-white/10 pb-3">
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors group ${
                        isProfileOpen
                          ? "bg-white/10 text-white"
                          : "text-white/80 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <User className="h-5 w-5 text-cyan-400" />
                        Mi Perfil
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-white/50 transition-transform ${
                          isProfileOpen ? "rotate-180 text-white" : ""
                        }`}
                      />
                    </button>

                    {isProfileOpen && (
                      <div className="mt-1.5 space-y-1 ml-4 pl-4 border-l border-white/10 animate-in slide-in-from-top-2 duration-200">
                        <div
                          onClick={() => handleNavClick("perfil")}
                          className={subNavItemClass(
                            currentView === "perfil"
                          )}
                        >
                          Perfil
                        </div>
                        <div
                          onClick={() => handleNavClick("evaluaciones")}
                          className={subNavItemClass(
                            currentView === "evaluaciones"
                          )}
                        >
                          Evaluaciones laborales
                        </div>
                        <div
                          onClick={() => handleNavClick("portafolio")}
                          className={subNavItemClass(
                            currentView === "portafolio"
                          )}
                        >
                          Portafolio
                        </div>
                        <div
                          onClick={() => handleNavClick("postulaciones")}
                          className={subNavItemClass(
                            currentView === "postulaciones"
                          )}
                        >
                          Postulaciones
                        </div>
                        <div
                          onClick={() => handleNavClick("actividad")}
                          className={subNavItemClass(currentView === "actividad")}
                        >
                          Actividad
                        </div>
                        <div
                          onClick={() => handleNavClick("invitaciones")}
                          className={subNavItemClass(
                            currentView === "invitaciones"
                          )}
                        >
                          Invitaciones
                        </div>
                        <div
                          onClick={() => handleNavClick("networking_personal")}
                          className={subNavItemClass(
                            currentView === "networking_personal"
                          )}
                        >
                          Mi networking
                        </div>
                        <div
                          onClick={() => handleNavClick("configuracion")}
                          className={subNavItemClass(
                            currentView === "configuracion"
                          )}
                        >
                          Configuración
                        </div>
                      </div>
                    )}
                  </div>

                  <div
                    onClick={() => handleNavClick("ofertas_exclusivas")}
                    className={navItemClass(currentView === "ofertas_exclusivas")}
                  >
                    <Briefcase className="h-5 w-5 mr-3 text-cyan-400" />{" "}
                    Ofertas exclusivas
                  </div>
                  <div
                    onClick={() => handleNavClick("ofertas_red")}
                    className={navItemClass(currentView === "ofertas_red")}
                  >
                    <Globe className="h-5 w-5 mr-3 text-cyan-400" /> Ofertas en la
                    red
                  </div>
                  <div
                    onClick={() => handleNavClick("networking_general")}
                    className={navItemClass(currentView === "networking_general")}
                  >
                    <Users className="h-5 w-5 mr-3 text-cyan-400" /> Networking
                  </div>
                  <div
                    onClick={() => handleNavClick("comunidad")}
                    className={navItemClass(currentView === "comunidad")}
                  >
                    <MessageSquare className="h-5 w-5 mr-3 text-cyan-400" />{" "}
                    Comunidad
                  </div>
                  <div
                    onClick={() => handleNavClick("embajadores")}
                    className={navItemClass(currentView === "embajadores")}
                  >
                    <Award className="h-5 w-5 mr-3 text-cyan-400" /> Embajadores
                  </div>
                  <div
                    onClick={() => handleNavClick("validacion")}
                    className={navItemClass(currentView === "validacion")}
                  >
                    <CheckCircle className="h-5 w-5 mr-3 text-cyan-400" />{" "}
                    Validación de prácticas
                  </div>
                </nav>
              </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto w-full p-4 lg:p-8">
              <div className="mb-4 text-xs font-semibold text-gray-500 flex items-center gap-2">
                 Aliados USIL <ChevronRight className="w-3 h-3" /> Portal Alumni & Empleabilidad <ChevronRight className="w-3 h-3" /> <span className="text-[#11216a] capitalize">{currentView.replace('_', ' ')}</span>
              </div>
              <div className="max-w-6xl mx-auto">{renderContent()}</div>
            </main>
          </>
        )}
      </div>
    </div>
  );
}

// Missing icon polyfill for generic view
function SendHorizontal(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 3 3 9-3 9 19-9ZM6 12h16" />
    </svg>
  );
}
