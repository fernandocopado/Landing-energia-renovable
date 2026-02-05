import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  ArrowLeft,
  Zap,
  Target,
  TrendingUp,
  Bot,
  Mail,
  Megaphone,
  Clock,
  Shield,
  Rocket,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Linkedin,
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const SERVICES = [
  { value: "placas_solares", label: "Placas Solares" },
  { value: "cargadores_ev", label: "Cargadores EV" },
  { value: "aerotermia", label: "Aerotermia" },
  { value: "otro", label: "Otro" },
];

const REVENUE_OPTIONS = [
  { value: "0-10k", label: "0 - 10.000€" },
  { value: "10k-50k", label: "10.000€ - 50.000€" },
  { value: "50k-100k", label: "50.000€ - 100.000€" },
  { value: "100k+", label: "Más de 100.000€" },
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Auditoría y Análisis",
    description: "Analizamos tu negocio, competencia y mercado de energías renovables para identificar oportunidades de captación.",
  },
  {
    number: "02",
    title: "Diseño del Embudo",
    description: "Creamos la arquitectura completa de tu sistema de captación: desde el primer contacto hasta el cierre de venta.",
  },
  {
    number: "03",
    title: "Contenido y Copy",
    description: "Desarrollamos mensajes persuasivos para anuncios, landing pages y emails que conectan con tu cliente ideal.",
  },
  {
    number: "04",
    title: "Implementación Técnica",
    description: "Configuramos campañas en Google y Meta, chatbots con IA y secuencias de email automatizadas.",
  },
  {
    number: "05",
    title: "Lanzamiento",
    description: "Activamos el sistema completo y empezamos a atraer leads cualificados para tu negocio.",
  },
  {
    number: "06",
    title: "Optimización Continua",
    description: "Monitorizamos métricas, realizamos tests A/B y ajustamos para maximizar el retorno de tu inversión.",
  },
];

const FAQ_ITEMS = [
  {
    question: "¿Qué hace un consultor de marketing digital especializado en energías renovables?",
    answer: "Un consultor de marketing digital te ayudará en la transformación digital de tu empresa de energías renovables. Debe tener formación en las distintas áreas del marketing como SEO, diseño web, redes sociales, publicidad online, diseño de embudos de ventas y analítica web. Nuestro equipo es especialista en publicidad online (Google Ads, Facebook Ads e Instagram Ads) y diseño de embudos de ventas específicos para el sector solar y de cargadores EV."
  },
  {
    question: "¿Cuánto tiempo se tarda en ver resultados?",
    answer: "Para poder diseñar, lanzar, medir y optimizar el sistema, necesitamos un mínimo de 4 meses de trabajo conjunto. Es el tiempo realista para empezar a generar resultados tangibles. Sin embargo, no creemos en los contratos de permanencia que te atan. Nuestra relación se basa en la confianza y los resultados, no en una firma que nos obligue si alguna de las partes no está satisfecha."
  },
  {
    question: "¿Cuáles son los problemas habituales de las empresas que no son rentables en internet?",
    answer: "Los problemas más comunes son: 1) Tener una web sin tráfico cualificado - es necesario saber cómo tus clientes potenciales buscan tus servicios en internet. 2) Campañas publicitarias poco rentables - por no conocer en profundidad las plataformas o por no realizar trabajo de optimización y seguimiento. 3) No tener implementados embudos de marketing o ventas - la mayoría de empresas no tienen un sistema para convertir desconocidos en clientes."
  },
  {
    question: "¿Cuándo necesito contratar un consultor de marketing digital?",
    answer: "Necesitas contratar un consultor cuando: empiezas en el mundo digital sin conocimientos suficientes, no consigues captar la atención de los clientes potenciales, te sientes perdido y no sabes si tu negocio tiene más recorrido online, no sabes diseñar un embudo de ventas, o no sabes crear campañas publicitarias optimizadas. Resumiendo: cuando le dedicas muchas horas a captar clientes y no alcanzas los objetivos propuestos."
  },
  {
    question: "¿Qué incluye el servicio de captación 360º?",
    answer: "El servicio incluye: auditoría completa de tu situación actual, diseño de embudo de ventas personalizado, creación de contenidos y copy persuasivo, implementación técnica de campañas y automatizaciones, lanzamiento y activación del sistema, y monitorización continua con tests A/B para optimizar resultados. Actúo como el director de marketing que tu empresa necesita, pero sin estar en nómina."
  },
  {
    question: "¿Cuánto cuesta el servicio?",
    answer: "La inversión depende de las necesidades específicas de tu empresa y los objetivos que quieras alcanzar. La inversión en publicidad en plataformas como Google o Meta no está incluida y dependerá de tus necesidades. Para darte un presupuesto personalizado, necesitamos conocer tu situación actual en una llamada de auditoría gratuita."
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    company_name: "",
    website: "",
    main_service: "",
    monthly_revenue: "",
    contact_name: "",
    email: "",
    phone: "",
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.company_name.trim() !== "";
      case 2:
        return formData.main_service !== "";
      case 3:
        return formData.monthly_revenue !== "";
      case 4:
        return (
          formData.contact_name.trim() !== "" &&
          formData.email.trim() !== "" &&
          formData.phone.trim() !== ""
        );
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    if (!canProceed()) return;
    setIsSubmitting(true);

    try {
      await axios.post(`${API}/leads`, formData);
      navigate("/gracias");
    } catch (error) {
      toast.error("Error al enviar el formulario. Inténtalo de nuevo.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen relative">
      {/* Hero Glow */}
      <div className="hero-glow absolute inset-0 pointer-events-none" />

      {/* Header */}
      <header className="glass fixed top-0 left-0 right-0 z-50 border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-[#00FF94]" />
            <span className="font-bold text-xl tracking-tight">EnergyGrowth</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#servicios" className="hidden md:block text-sm text-[#A1A1AA] hover:text-[#00FF94] transition-colors duration-200">
              Servicios
            </a>
            <a href="#nosotros" className="hidden md:block text-sm text-[#A1A1AA] hover:text-[#00FF94] transition-colors duration-200">
              Nosotros
            </a>
            <a href="#faq" className="hidden md:block text-sm text-[#A1A1AA] hover:text-[#00FF94] transition-colors duration-200">
              FAQ
            </a>
            <a href="/login" className="text-sm text-[#A1A1AA] hover:text-[#00FF94] transition-colors duration-200" data-testid="admin-link">
              Admin
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 relative z-10">
        {/* ==================== HERO SECTION ==================== */}
        <section className="px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left - Hero Content */}
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A0A0A] border border-[#1a1a1a] rounded-sm mb-8">
                  <span className="w-2 h-2 bg-[#00FF94] rounded-full animate-pulse" />
                  <span className="text-sm text-[#A1A1AA]">
                    Publicidad Online | Embudos de Marketing y Estrategias en LinkedIn para empresas de Energías Renovables
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
                  Hacemos crecer tu negocio de{" "}
                  <span className="text-[#00FF94]">energías renovables</span>
                </h1>

                <p className="text-xl text-[#A1A1AA] mb-6 max-w-xl">
                  Empieza a captar clientes todos los meses de forma predecible. 
                  Consigue leads cualificados para instalaciones solares y cargadores EV.
                </p>

                <p className="text-lg text-white/80 mb-8 max-w-xl border-l-2 border-[#00FF94] pl-4">
                  Es hora de implementar un sistema de marketing 360º para convertir 
                  desconocidos en clientes que te contraten una y otra vez.
                </p>

                <Button
                  onClick={scrollToForm}
                  className="bg-[#00FF94] text-black hover:bg-[#00CC76] font-bold btn-glow text-lg px-8 py-6 h-auto"
                  data-testid="hero-cta-button"
                >
                  Quiero captar más clientes
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mt-12">
                  <div className="opacity-0 animate-fade-in-up delay-200" style={{ animationFillMode: "forwards" }}>
                    <p className="text-3xl font-black text-[#00FF94]">+250</p>
                    <p className="text-sm text-[#52525B]">Clientes activos</p>
                  </div>
                  <div className="opacity-0 animate-fade-in-up delay-300" style={{ animationFillMode: "forwards" }}>
                    <p className="text-3xl font-black text-[#00FF94]">85%</p>
                    <p className="text-sm text-[#52525B]">Ratio de conversión</p>
                  </div>
                  <div className="opacity-0 animate-fade-in-up delay-400" style={{ animationFillMode: "forwards" }}>
                    <p className="text-3xl font-black text-[#00FF94]">3.5x</p>
                    <p className="text-sm text-[#52525B]">ROI promedio</p>
                  </div>
                </div>
              </div>

              {/* Right - Multi-step Form */}
              <div
                id="lead-form"
                className="bg-[#080808] border-2 border-[#00FF94]/50 p-8 lg:p-10 animate-fade-in-up delay-200 shadow-[0_0_30px_rgba(0,255,148,0.15)]"
                style={{ animationFillMode: "forwards" }}
                data-testid="lead-form-container"
              >
                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-[#A1A1AA]">
                      Paso {step} de {totalSteps}
                    </span>
                    <span className="text-sm text-[#00FF94] font-medium">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <Progress value={progress} className="h-1 bg-[#1a1a1a]" />
                </div>

                {/* Step 1 */}
                {step === 1 && (
                  <div className="space-y-6 animate-slide-in-right" key="step1">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Cuéntanos sobre tu empresa</h2>
                      <p className="text-[#A1A1AA]">Queremos conocerte mejor para ofrecerte una estrategia personalizada</p>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="company_name" className="text-[#A1A1AA] mb-2 block">Nombre de la empresa *</Label>
                        <Input id="company_name" data-testid="input-company-name" placeholder="Ej: Solar Solutions S.L." value={formData.company_name} onChange={(e) => handleInputChange("company_name", e.target.value)} className="bg-[#0d0d0d] border-[#1a1a1a] focus:border-[#00FF94] h-12" />
                      </div>
                      <div>
                        <Label htmlFor="website" className="text-[#A1A1AA] mb-2 block">Web (opcional)</Label>
                        <Input id="website" data-testid="input-website" placeholder="https://tuempresa.com" value={formData.website} onChange={(e) => handleInputChange("website", e.target.value)} className="bg-[#0d0d0d] border-[#1a1a1a] focus:border-[#00FF94] h-12" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2 */}
                {step === 2 && (
                  <div className="space-y-6 animate-slide-in-right" key="step2">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">¿Qué servicio principal vendes?</h2>
                      <p className="text-[#A1A1AA]">Selecciona tu área de especialización</p>
                    </div>
                    <div className="space-y-3">
                      {SERVICES.map((service) => (
                        <button key={service.value} data-testid={`service-${service.value}`} onClick={() => handleInputChange("main_service", service.value)} className={`radio-option w-full p-4 text-left border transition-colors duration-200 ${formData.main_service === service.value ? "selected border-[#00FF94] bg-[#00FF94]/10" : "border-[#1a1a1a] bg-[#0d0d0d] hover:border-[#00FF94]/50"}`}>
                          <span className="font-medium">{service.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3 */}
                {step === 3 && (
                  <div className="space-y-6 animate-slide-in-right" key="step3">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">¿Cuál es tu facturación mensual?</h2>
                      <p className="text-[#A1A1AA]">Esto nos ayuda a dimensionar tu estrategia</p>
                    </div>
                    <div className="space-y-3">
                      {REVENUE_OPTIONS.map((option) => (
                        <button key={option.value} data-testid={`revenue-${option.value}`} onClick={() => handleInputChange("monthly_revenue", option.value)} className={`radio-option w-full p-4 text-left border transition-colors duration-200 ${formData.monthly_revenue === option.value ? "selected border-[#00FF94] bg-[#00FF94]/10" : "border-[#1a1a1a] bg-[#0d0d0d] hover:border-[#00FF94]/50"}`}>
                          <span className="font-medium">{option.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 4 */}
                {step === 4 && (
                  <div className="space-y-6 animate-slide-in-right" key="step4">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Tus datos de contacto</h2>
                      <p className="text-[#A1A1AA]">Te contactaremos con una propuesta personalizada</p>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="contact_name" className="text-[#A1A1AA] mb-2 block">Tu nombre *</Label>
                        <Input id="contact_name" data-testid="input-contact-name" placeholder="Ej: Juan García" value={formData.contact_name} onChange={(e) => handleInputChange("contact_name", e.target.value)} className="bg-[#0d0d0d] border-[#1a1a1a] focus:border-[#00FF94] h-12" />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-[#A1A1AA] mb-2 block">Email *</Label>
                        <Input id="email" data-testid="input-email" type="email" placeholder="tu@email.com" value={formData.email} onChange={(e) => handleInputChange("email", e.target.value)} className="bg-[#0d0d0d] border-[#1a1a1a] focus:border-[#00FF94] h-12" />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-[#A1A1AA] mb-2 block">Teléfono *</Label>
                        <Input id="phone" data-testid="input-phone" type="tel" placeholder="+34 600 000 000" value={formData.phone} onChange={(e) => handleInputChange("phone", e.target.value)} className="bg-[#0d0d0d] border-[#1a1a1a] focus:border-[#00FF94] h-12" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  {step > 1 ? (
                    <Button variant="outline" onClick={prevStep} data-testid="btn-prev-step" className="border-[#1a1a1a] hover:border-[#00FF94] hover:text-[#00FF94] bg-transparent">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Anterior
                    </Button>
                  ) : (
                    <div />
                  )}
                  {step < totalSteps ? (
                    <Button onClick={nextStep} disabled={!canProceed()} data-testid="btn-next-step" className="bg-[#00FF94] text-black hover:bg-[#00CC76] font-bold btn-glow disabled:opacity-50 disabled:cursor-not-allowed">
                      Siguiente
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button onClick={handleSubmit} disabled={!canProceed() || isSubmitting} data-testid="btn-submit-form" className="bg-[#00FF94] text-black hover:bg-[#00CC76] font-bold btn-glow disabled:opacity-50">
                      {isSubmitting ? "Enviando..." : "Solicitar Estrategia"}
                      {!isSubmitting && <ArrowRight className="w-4 h-4 ml-2" />}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== PROBLEM SECTION ==================== */}
        <section className="px-6 py-24">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">
              Pero tu realidad hoy se parece más a <span className="text-[#00FF94]">esto</span>
            </h2>
            <p className="text-[#A1A1AA] text-lg mb-12 text-center">La escena es siempre la misma...</p>
            <div className="space-y-6">
              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 hover:border-[#00FF94]/30 transition-colors">
                <p className="text-[#A1A1AA] text-lg">
                  Abres el panel de <span className="text-white font-medium">Google Ads</span> y sientes esa punzada en el estómago. 
                  El presupuesto se esfuma, los clics entran, pero <span className="text-[#00FF94]">el teléfono no suena</span>.
                </p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 hover:border-[#00FF94]/30 transition-colors">
                <p className="text-[#A1A1AA] text-lg">
                  En Meta captas leads a través del formulario nativo, pero cuando les llamas, 
                  <span className="text-[#00FF94]"> no se acuerdan que han dejado sus datos</span>.
                </p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 hover:border-[#00FF94]/30 transition-colors">
                <p className="text-[#A1A1AA] text-lg">
                  Abres Instagram, y ahí están ellos. <span className="text-white font-medium">Tus competidores</span>. 
                  Acaparan toda la atención, se llevan a los clientes que deberían ser tuyos y parece que lo hacen sin esfuerzo.
                </p>
              </div>
              <div className="text-center mt-10">
                <p className="text-xl text-white font-medium italic">"¿Pero qué es lo que estoy haciendo mal?"</p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SOLUTION SECTION ==================== */}
        <section className="px-6 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">La respuesta es más sencilla de lo que crees</h2>
            <p className="text-[#00FF94] text-xl mb-12">(y no, la culpa no es tuya)</p>
            <div className="text-left space-y-6 text-lg text-[#A1A1AA]">
              <p>
                Antes, las cosas eran más sencillas. Lanzabas un anuncio en Google, publicabas algo en redes y los clientes llegaban.
                <span className="text-white font-medium"> Pero ese juego se acabó</span>. Las reglas han cambiado por completo.
              </p>
              <p>
                Hoy el mercado de energías renovables se ha sofisticado, hay más competidores que nunca y eso ha 
                <span className="text-[#00FF94]"> disparado los costes</span> para conseguir un solo cliente.
              </p>
              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 my-8">
                <p className="text-white text-xl">
                  Cada pieza puede ser buena por separado, pero no están conectadas. Es como tener a los mejores músicos del mundo, 
                  pero cada uno toca una canción diferente en una habitación separada.
                </p>
                <p className="text-[#00FF94] text-xl mt-4 font-medium">
                  El resultado no es una sinfonía, es ruido. Y el ruido no atrae clientes. Los espanta.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== ABOUT US SECTION ==================== */}
        <section id="nosotros" className="px-6 py-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-16 text-center">
              Y estos somos <span className="text-[#00FF94]">nosotros</span>
            </h2>

            {/* Consultant 1 - Fernando Copado */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
              {/* Photo */}
              <div className="relative flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#00FF94] rounded-full blur-3xl opacity-20 scale-110" />
                  <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#00FF94]/30" style={{ background: "radial-gradient(circle, #00FF94 0%, #00CC76 50%, #009955 100%)" }}>
                    <img 
                      src="https://customer-assets.emergentagent.com/job_solarleadgen/artifacts/ycapc3gk_Consultor-media-buyer.png.webp" 
                      alt="Fernando Copado - Consultor Media Buyer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="border-l-2 border-[#00FF94] pl-8">
                <p className="text-[#A1A1AA] text-lg mb-2">HOLA, SOY</p>
                <h3 className="text-4xl md:text-5xl font-black mb-4">FERNANDO COPADO</h3>
                <p className="text-xl text-[#00FF94] font-bold mb-6">Embudos de Ventas y Publicidad Digital</p>
                <a 
                  href="https://www.linkedin.com/in/fernando-copado-consultor-growth-marketing/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#A1A1AA] hover:text-[#00FF94] transition-colors mb-6"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm">Ver perfil en LinkedIn</span>
                </a>
                
                <div className="space-y-4 text-[#A1A1AA]">
                  <p>
                    Pongo tu negocio frente a personas interesadas en tus servicios. ¿Cómo? Creando campañas publicitarias 
                    optimizadas para enviarles a un embudo de ventas donde puedas ganarte su confianza y demostrar que eres 
                    la mejor solución a su problema.
                  </p>
                  <p>
                    Dentro de una estrategia de ventas ganadora, tienes que tener en cuenta todas las piezas del Customer Journey 
                    de tus clientes potenciales, es decir, conocer el camino por el que pasan antes, durante y después de comprar 
                    y tener claros los puntos de contacto con la marca.
                  </p>
                  <p>
                    En este sentido, es lo que ofrezco a mis clientes: diseñar todo su sistema de ventas desde la adquisición 
                    de tráfico cualificado hasta la implementación de funnels de conversión y automatizar su marketing.
                  </p>
                </div>
              </div>
            </div>

            {/* Consultant 2 - Domingo Barquilla */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Info - Left side on this one */}
              <div className="border-l-2 border-[#00FF94] pl-8 order-2 md:order-1">
                <p className="text-[#A1A1AA] text-lg mb-2">HOLA, SOY</p>
                <h3 className="text-4xl md:text-5xl font-black mb-4">DOMINGO BARQUILLA</h3>
                <p className="text-xl text-[#00FF94] font-bold mb-4">LinkedIn Lead Generation & Marketing Automatizado</p>
                <a 
                  href="https://www.linkedin.com/in/domingobarquilla/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#A1A1AA] hover:text-[#00FF94] transition-colors mb-6"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm">Ver perfil en LinkedIn</span>
                </a>
                
                <div className="space-y-4 text-[#A1A1AA]">
                  <p>
                    Estoy especializado en estrategias de captación de leads en LinkedIn y marketing automatizado. 
                    Ayudo a empresas de energías renovables a posicionarse como referentes en su sector y captar 
                    clientes B2B de alto valor.
                  </p>
                  <p>
                    Como conocedor de las estrategias de LinkedIn, tengo todas las respuestas que necesitas cuando se trata 
                    de conseguir que tu negocio se haga notar y posicione mejor en esta red profesional. Además, implemento 
                    sistemas de automatización que trabajan 24/7 para ti.
                  </p>
                  <p>
                    Me encargo de todas las necesidades de investigación de tu público objetivo, creación de contenidos 
                    estratégicos y campañas de outreach, trabajando contigo para elaborar una estrategia de marketing 
                    automatizada que te ayudará a conseguir reuniones con decisores de compra.
                  </p>
                </div>
              </div>

              {/* Photo - Right side */}
              <div className="relative flex justify-center order-1 md:order-2">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#00FF94] rounded-full blur-3xl opacity-20 scale-110" />
                  <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#00FF94]/30" style={{ background: "radial-gradient(circle, #00FF94 0%, #00CC76 50%, #009955 100%)" }}>
                    <img 
                      src="https://customer-assets.emergentagent.com/job_solarleadgen/artifacts/dgvce4wo_senor-domingo.png.webp" 
                      alt="Domingo Barquilla - Especialista LinkedIn"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== LINKEDIN STRATEGY SECTION ==================== */}
        <section className="px-6 py-24">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left - Content */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0a0a0a] border border-[#00FF94]/30 rounded-sm mb-6">
                  <Linkedin className="w-4 h-4 text-[#00FF94]" />
                  <span className="text-sm text-[#00FF94] font-medium">Estrategia Premium</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                  LinkedIn: El canal <span className="text-[#00FF94]">B2B más potente</span> para energías renovables
                </h2>

                <p className="text-lg text-[#A1A1AA] mb-6">
                  Mientras tu competencia sigue peleando por clics caros en Google, los decisores de compra 
                  de grandes proyectos solares e industriales están en LinkedIn. Y nosotros sabemos cómo llegar a ellos.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#00FF94] rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-black" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Acceso directo a decisores</p>
                      <p className="text-[#A1A1AA] text-sm">Conecta con gerentes, directores de operaciones y facility managers que deciden sobre instalaciones solares e industriales.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#00FF94] rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-black" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Posicionamiento como experto</p>
                      <p className="text-[#A1A1AA] text-sm">Contenido estratégico que te posiciona como referente del sector renovable en tu zona geográfica.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#00FF94] rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-black" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Outreach automatizado</p>
                      <p className="text-[#A1A1AA] text-sm">Secuencias de mensajes personalizados que generan reuniones cualificadas en piloto automático.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#00FF94] rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-black" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Leads de alto valor</p>
                      <p className="text-[#A1A1AA] text-sm">Proyectos industriales y comerciales con tickets medios 10x superiores al residencial.</p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" })}
                  className="bg-[#00FF94] text-black hover:bg-[#00CC76] font-bold btn-glow"
                >
                  Quiero captar clientes B2B
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Right - Stats & Visual */}
              <div className="space-y-6">
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Linkedin className="w-6 h-6 text-[#0A66C2]" />
                    ¿Por qué LinkedIn para el sector renovable?
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-[#A1A1AA]">Decisores en LinkedIn España</span>
                        <span className="text-[#00FF94] font-bold">+4M</span>
                      </div>
                      <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                        <div className="h-full bg-[#00FF94] rounded-full" style={{ width: "85%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-[#A1A1AA]">Tasa de respuesta vs email frío</span>
                        <span className="text-[#00FF94] font-bold">3x mayor</span>
                      </div>
                      <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                        <div className="h-full bg-[#00FF94] rounded-full" style={{ width: "75%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-[#A1A1AA]">Coste por lead cualificado B2B</span>
                        <span className="text-[#00FF94] font-bold">-60% vs Ads</span>
                      </div>
                      <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                        <div className="h-full bg-[#00FF94] rounded-full" style={{ width: "90%" }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0a0a0a] border border-[#00FF94]/30 p-6">
                  <p className="text-[#00FF94] font-bold mb-2">Ideal para:</p>
                  <ul className="space-y-2 text-[#A1A1AA]">
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-[#00FF94]" />
                      Instalaciones solares industriales y comerciales
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-[#00FF94]" />
                      Proyectos de autoconsumo para empresas
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-[#00FF94]" />
                      Flotas de cargadores EV para empresas
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-[#00FF94]" />
                      PPAs y contratos de energía a largo plazo
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SERVICES SECTION ==================== */}
        <section id="servicios" className="px-6 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Sistema de Captación <span className="text-[#00FF94]">360º</span></h2>
              <p className="text-lg text-[#A1A1AA] max-w-2xl mx-auto">El método para NO quemar dinero. Empieza a recibir clientes y deja de apagar fuegos.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 hover:border-[#00FF94]/50 transition-colors duration-300 group">
                <div className="w-12 h-12 bg-[#00FF94]/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#00FF94]/20 transition-colors">
                  <Target className="w-6 h-6 text-[#00FF94]" />
                </div>
                <h3 className="text-xl font-bold mb-3">Atracción Estratégica</h3>
                <p className="text-[#A1A1AA]">Campañas de Google Ads y Meta Ads para atraer al perfil exacto de cliente de energías renovables que está buscando activamente una solución como la tuya.</p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 hover:border-[#00FF94]/50 transition-colors duration-300 group">
                <div className="w-12 h-12 bg-[#00FF94]/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#00FF94]/20 transition-colors">
                  <TrendingUp className="w-6 h-6 text-[#00FF94]" />
                </div>
                <h3 className="text-xl font-bold mb-3">Conversión Inteligente</h3>
                <p className="text-[#A1A1AA]">Páginas de destino y embudos de venta diseñados con un único objetivo: convertir a un visitante curioso en un lead cualificado para instalaciones solares o cargadores EV.</p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 hover:border-[#00FF94]/50 transition-colors duration-300 group">
                <div className="w-12 h-12 bg-[#00FF94]/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#00FF94]/20 transition-colors">
                  <Bot className="w-6 h-6 text-[#00FF94]" />
                </div>
                <h3 className="text-xl font-bold mb-3">Automatización con IA 24/7</h3>
                <p className="text-[#A1A1AA]">Chatbots y agentes de IA en tu web para atención 24/7 que cualifican leads y agendan reuniones, asegurando que no se te escape ni una sola venta.</p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 hover:border-[#00FF94]/50 transition-colors duration-300 group">
                <div className="w-12 h-12 bg-[#00FF94]/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#00FF94]/20 transition-colors">
                  <Megaphone className="w-6 h-6 text-[#00FF94]" />
                </div>
                <h3 className="text-xl font-bold mb-3">Marketing de Contenidos</h3>
                <p className="text-[#A1A1AA]">Contenido de valor para posicionarte como el experto de referencia en energías renovables de tu zona y atraer clientes de forma natural.</p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 hover:border-[#00FF94]/50 transition-colors duration-300 group">
                <div className="w-12 h-12 bg-[#00FF94]/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#00FF94]/20 transition-colors">
                  <Mail className="w-6 h-6 text-[#00FF94]" />
                </div>
                <h3 className="text-xl font-bold mb-3">Nurturing y Cierre</h3>
                <p className="text-[#A1A1AA]">Secuencias de email marketing automáticas que generan confianza y acompañan a tus potenciales clientes hasta que están listos para la venta.</p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 hover:border-[#00FF94]/50 transition-colors duration-300 group">
                <div className="w-12 h-12 bg-[#00FF94]/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#00FF94]/20 transition-colors">
                  <BarChart3 className="w-6 h-6 text-[#00FF94]" />
                </div>
                <h3 className="text-xl font-bold mb-3">CRM y Seguimiento</h3>
                <p className="text-[#A1A1AA]">Sistema de gestión de leads con pipeline visual para que nunca más pierdas una oportunidad de venta por falta de seguimiento.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== BENEFITS SECTION ==================== */}
        <section className="px-6 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Lo que conseguirás con el Sistema <span className="text-[#00FF94]">360º</span></h2>
              <p className="text-lg text-[#A1A1AA] max-w-2xl mx-auto">Más allá de los clics y las métricas de vanidad, lo que de verdad necesitas son resultados tangibles.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0"><div className="w-10 h-10 bg-[#00FF94] rounded-sm flex items-center justify-center"><TrendingUp className="w-5 h-5 text-black" /></div></div>
                <div><h3 className="font-bold text-lg mb-2">Flujo constante de oportunidades</h3><p className="text-[#A1A1AA]">Se acabó la montaña rusa. Un sistema que atrae leads cualificados de forma continua para que tu equipo comercial tenga siempre la agenda llena.</p></div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0"><div className="w-10 h-10 bg-[#00FF94] rounded-sm flex items-center justify-center"><Clock className="w-5 h-5 text-black" /></div></div>
                <div><h3 className="font-bold text-lg mb-2">Más tiempo para tu negocio</h3><p className="text-[#A1A1AA]">Delega toda la estrategia, ejecución y optimización. Recupera las horas que hoy pierdes intentando descifrar campañas.</p></div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0"><div className="w-10 h-10 bg-[#00FF94] rounded-sm flex items-center justify-center"><Shield className="w-5 h-5 text-black" /></div></div>
                <div><h3 className="font-bold text-lg mb-2">Inversión bajo control</h3><p className="text-[#A1A1AA]">Informes claros y transparentes para que entiendas el retorno de cada euro invertido. Control total sin el estrés operativo.</p></div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0"><div className="w-10 h-10 bg-[#00FF94] rounded-sm flex items-center justify-center"><BadgeCheck className="w-5 h-5 text-black" /></div></div>
                <div><h3 className="font-bold text-lg mb-2">Ahorro de costes</h3><p className="text-[#A1A1AA]">Accede a un director de marketing 360º por un coste mucho más reducido que contratar un equipo interno o múltiples agencias.</p></div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0"><div className="w-10 h-10 bg-[#00FF94] rounded-sm flex items-center justify-center"><Rocket className="w-5 h-5 text-black" /></div></div>
                <div><h3 className="font-bold text-lg mb-2">Ventaja sobre la competencia</h3><p className="text-[#A1A1AA]">Mientras tus competidores siguen con tácticas obsoletas, tú tendrás un sistema cohesionado con IA y automatizaciones.</p></div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0"><div className="w-10 h-10 bg-[#00FF94] rounded-sm flex items-center justify-center"><BarChart3 className="w-5 h-5 text-black" /></div></div>
                <div><h3 className="font-bold text-lg mb-2">Preparado para escalar</h3><p className="text-[#A1A1AA]">Un sistema modular y flexible que crece al mismo ritmo que tu empresa. Si mañana quieres duplicar tu captación, el sistema está listo.</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== IS THIS FOR YOU SECTION ==================== */}
        <section className="px-6 py-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">¿Es esto para ti?</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center gap-3 mb-6"><CheckCircle2 className="w-8 h-8 text-[#00FF94]" /><h3 className="text-2xl font-bold">Esto es para ti si...</h3></div>
                <ul className="space-y-4">
                  {["Tienes una empresa de instalaciones solares, cargadores EV o aerotermia y quieres crecer.", "Vendes servicios de alto valor y necesitas un flujo constante de leads cualificados.", "Estás dispuesto a invertir un presupuesto adecuado porque entiendes que los resultados requieren recursos.", "Tu servicio ya está validado en el mercado, pero te falta el sistema para escalar.", "Estás cansado de coordinar múltiples freelancers o agencias y buscas una solución 360º."].map((item, i) => (
                    <li key={i} className="flex items-start gap-3"><ChevronRight className="w-5 h-5 text-[#00FF94] flex-shrink-0 mt-0.5" /><span className="text-[#A1A1AA]">{item}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-6"><XCircle className="w-8 h-8 text-red-500" /><h3 className="text-2xl font-bold">Esto NO es para ti si...</h3></div>
                <ul className="space-y-4">
                  {["No tienes claro si el marketing digital es necesario para tu negocio.", "Aún no has validado tu oferta en el mercado.", "Tu principal criterio para decidir es el precio y no el valor.", "No estás dispuesto a implicarte en el proceso.", "Tienes una mentalidad de 'solución rápida'."].map((item, i) => (
                    <li key={i} className="flex items-start gap-3"><ChevronRight className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" /><span className="text-[#A1A1AA]">{item}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== PROCESS SECTION ==================== */}
        <section id="proceso" className="px-6 py-24">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Así es como vamos a <span className="text-[#00FF94]">transformar</span> tu marketing</h2>
              <p className="text-lg text-[#A1A1AA] max-w-2xl mx-auto">Sin sorpresas ni jerga técnica. Un proceso probado y ordenado.</p>
            </div>
            <div className="space-y-6">
              {PROCESS_STEPS.map((s, i) => (
                <div key={i} className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 flex gap-6 items-start hover:border-[#00FF94]/50 transition-colors">
                  <div className="text-4xl font-black text-[#00FF94]/30">{s.number}</div>
                  <div><h3 className="text-xl font-bold mb-2">{s.title}</h3><p className="text-[#A1A1AA]">{s.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== FAQ SECTION ==================== */}
        <section id="faq" className="px-6 py-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Preguntas <span className="text-[#00FF94]">Frecuentes</span></h2>
              <p className="text-lg text-[#A1A1AA]">Resolvemos tus dudas antes de dar el paso</p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {FAQ_ITEMS.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-[#0a0a0a] border border-[#1a1a1a] px-6 data-[state=open]:border-[#00FF94]/50"
                >
                  <AccordionTrigger className="text-left hover:no-underline hover:text-[#00FF94] py-6">
                    <span className="font-bold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[#A1A1AA] pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ==================== FINAL CTA SECTION ==================== */}
        <section className="px-6 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Llegados a este punto, solo tienes <span className="text-[#00FF94]">dos opciones</span></h2>
            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 text-left">
                <p className="text-red-400 font-bold mb-4">Opción 1: Cerrar esta página</p>
                <p className="text-[#A1A1AA]">Seguir como hasta ahora. Quemando presupuesto en campañas que no rinden, con la incertidumbre de no saber si el próximo mes entrarán clientes.</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#00FF94] p-8 text-left">
                <p className="text-[#00FF94] font-bold mb-4">Opción 2: Tomar acción</p>
                <p className="text-[#A1A1AA]">Instalar en tu negocio un sistema de captación de clientes predecible y rentable. Completar el formulario ahora para que analicemos tu caso.</p>
              </div>
            </div>
            <Button onClick={scrollToForm} className="bg-[#00FF94] text-black hover:bg-[#00CC76] font-bold btn-glow text-lg px-10 py-6 h-auto" data-testid="final-cta-button">
              Quiero captar más clientes para mi negocio
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-[#1a1a1a] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#00FF94]" />
            <span className="font-bold">EnergyGrowth</span>
          </div>
          <p className="text-sm text-[#52525B]">© 2025 EnergyGrowth. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
