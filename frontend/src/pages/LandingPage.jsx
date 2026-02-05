import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, Zap, Target, TrendingUp, Users, CheckCircle2 } from "lucide-react";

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

  return (
    <div className="min-h-screen relative">
      {/* Hero Glow */}
      <div className="hero-glow absolute inset-0 pointer-events-none" />

      {/* Header */}
      <header className="glass fixed top-0 left-0 right-0 z-50 border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-[#00FF94]" />
            <span className="font-bold text-xl tracking-tight">EnergyGrowth</span>
          </div>
          <a
            href="/admin"
            className="text-sm text-[#A1A1AA] hover:text-[#00FF94] transition-colors duration-200"
            data-testid="admin-link"
          >
            Admin
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left - Hero Content */}
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A0A0A] border border-[#27272A] rounded-sm mb-8">
                <span className="w-2 h-2 bg-[#00FF94] rounded-full animate-pulse" />
                <span className="text-sm text-[#A1A1AA]">
                  Tu departamento de marketing externo
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
                Hacemos crecer tu negocio de{" "}
                <span className="text-[#00FF94]">energías renovables</span>
              </h1>

              <p className="text-lg text-[#A1A1AA] mb-8 max-w-xl">
                Deja de contratar freelancers o costosos equipos internos. Nosotros
                te traemos leads cualificados para instalaciones solares y cargadores
                EV.
              </p>

              {/* Pain Points */}
              <div className="space-y-4 mb-12">
                <div className="flex items-start gap-3 opacity-0 animate-fade-in-up delay-100" style={{ animationFillMode: 'forwards' }}>
                  <CheckCircle2 className="w-5 h-5 text-[#00FF94] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A1A1AA]">
                    Sin presupuesto desperdiciado en anuncios que no convierten
                  </span>
                </div>
                <div className="flex items-start gap-3 opacity-0 animate-fade-in-up delay-200" style={{ animationFillMode: 'forwards' }}>
                  <CheckCircle2 className="w-5 h-5 text-[#00FF94] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A1A1AA]">
                    Seguimiento automatizado de cada lead hasta el cierre
                  </span>
                </div>
                <div className="flex items-start gap-3 opacity-0 animate-fade-in-up delay-300" style={{ animationFillMode: 'forwards' }}>
                  <CheckCircle2 className="w-5 h-5 text-[#00FF94] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A1A1AA]">
                    Marketing y ventas conectados para maximizar conversiones
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="opacity-0 animate-fade-in-up delay-200" style={{ animationFillMode: 'forwards' }}>
                  <p className="text-3xl font-black text-[#00FF94]">+250</p>
                  <p className="text-sm text-[#52525B]">Clientes activos</p>
                </div>
                <div className="opacity-0 animate-fade-in-up delay-300" style={{ animationFillMode: 'forwards' }}>
                  <p className="text-3xl font-black text-[#00FF94]">85%</p>
                  <p className="text-sm text-[#52525B]">Ratio de conversión</p>
                </div>
                <div className="opacity-0 animate-fade-in-up delay-400" style={{ animationFillMode: 'forwards' }}>
                  <p className="text-3xl font-black text-[#00FF94]">3.5x</p>
                  <p className="text-sm text-[#52525B]">ROI promedio</p>
                </div>
              </div>
            </div>

            {/* Right - Multi-step Form */}
            <div
              className="bg-[#0A0A0A] border border-[#27272A] p-8 lg:p-10 animate-fade-in-up delay-200"
              style={{ animationFillMode: 'forwards' }}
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
                <Progress value={progress} className="h-1 bg-[#27272A]" />
              </div>

              {/* Step 1 - Company Info */}
              {step === 1 && (
                <div className="space-y-6 animate-slide-in-right" key="step1">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      Cuéntanos sobre tu empresa
                    </h2>
                    <p className="text-[#A1A1AA]">
                      Queremos conocerte mejor para ofrecerte una estrategia
                      personalizada
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="company_name" className="text-[#A1A1AA] mb-2 block">
                        Nombre de la empresa *
                      </Label>
                      <Input
                        id="company_name"
                        data-testid="input-company-name"
                        placeholder="Ej: Solar Solutions S.L."
                        value={formData.company_name}
                        onChange={(e) =>
                          handleInputChange("company_name", e.target.value)
                        }
                        className="bg-[#121212] border-[#27272A] focus:border-[#00FF94] h-12"
                      />
                    </div>

                    <div>
                      <Label htmlFor="website" className="text-[#A1A1AA] mb-2 block">
                        Web (opcional)
                      </Label>
                      <Input
                        id="website"
                        data-testid="input-website"
                        placeholder="https://tuempresa.com"
                        value={formData.website}
                        onChange={(e) =>
                          handleInputChange("website", e.target.value)
                        }
                        className="bg-[#121212] border-[#27272A] focus:border-[#00FF94] h-12"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2 - Service */}
              {step === 2 && (
                <div className="space-y-6 animate-slide-in-right" key="step2">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      ¿Qué servicio principal vendes?
                    </h2>
                    <p className="text-[#A1A1AA]">
                      Selecciona tu área de especialización
                    </p>
                  </div>

                  <div className="space-y-3">
                    {SERVICES.map((service) => (
                      <button
                        key={service.value}
                        data-testid={`service-${service.value}`}
                        onClick={() =>
                          handleInputChange("main_service", service.value)
                        }
                        className={`radio-option w-full p-4 text-left border transition-colors duration-200 ${
                          formData.main_service === service.value
                            ? "selected border-[#00FF94] bg-[#00FF94]/10"
                            : "border-[#27272A] bg-[#121212] hover:border-[#00FF94]/50"
                        }`}
                      >
                        <span className="font-medium">{service.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 - Revenue */}
              {step === 3 && (
                <div className="space-y-6 animate-slide-in-right" key="step3">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      ¿Cuál es tu facturación mensual?
                    </h2>
                    <p className="text-[#A1A1AA]">
                      Esto nos ayuda a dimensionar tu estrategia
                    </p>
                  </div>

                  <div className="space-y-3">
                    {REVENUE_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        data-testid={`revenue-${option.value}`}
                        onClick={() =>
                          handleInputChange("monthly_revenue", option.value)
                        }
                        className={`radio-option w-full p-4 text-left border transition-colors duration-200 ${
                          formData.monthly_revenue === option.value
                            ? "selected border-[#00FF94] bg-[#00FF94]/10"
                            : "border-[#27272A] bg-[#121212] hover:border-[#00FF94]/50"
                        }`}
                      >
                        <span className="font-medium">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4 - Contact */}
              {step === 4 && (
                <div className="space-y-6 animate-slide-in-right" key="step4">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Tus datos de contacto</h2>
                    <p className="text-[#A1A1AA]">
                      Te contactaremos con una propuesta personalizada
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="contact_name" className="text-[#A1A1AA] mb-2 block">
                        Tu nombre *
                      </Label>
                      <Input
                        id="contact_name"
                        data-testid="input-contact-name"
                        placeholder="Ej: Juan García"
                        value={formData.contact_name}
                        onChange={(e) =>
                          handleInputChange("contact_name", e.target.value)
                        }
                        className="bg-[#121212] border-[#27272A] focus:border-[#00FF94] h-12"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-[#A1A1AA] mb-2 block">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        data-testid="input-email"
                        type="email"
                        placeholder="tu@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        className="bg-[#121212] border-[#27272A] focus:border-[#00FF94] h-12"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-[#A1A1AA] mb-2 block">
                        Teléfono *
                      </Label>
                      <Input
                        id="phone"
                        data-testid="input-phone"
                        type="tel"
                        placeholder="+34 600 000 000"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        className="bg-[#121212] border-[#27272A] focus:border-[#00FF94] h-12"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                {step > 1 ? (
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    data-testid="btn-prev-step"
                    className="border-[#27272A] hover:border-[#00FF94] hover:text-[#00FF94] bg-transparent"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Anterior
                  </Button>
                ) : (
                  <div />
                )}

                {step < totalSteps ? (
                  <Button
                    onClick={nextStep}
                    disabled={!canProceed()}
                    data-testid="btn-next-step"
                    className="bg-[#00FF94] text-black hover:bg-[#00CC76] font-bold btn-glow disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Siguiente
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!canProceed() || isSubmitting}
                    data-testid="btn-submit-form"
                    className="bg-[#00FF94] text-black hover:bg-[#00CC76] font-bold btn-glow disabled:opacity-50"
                  >
                    {isSubmitting ? "Enviando..." : "Solicitar Estrategia"}
                    {!isSubmitting && <ArrowRight className="w-4 h-4 ml-2" />}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto mt-32">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Tu equipo de marketing{" "}
            <span className="text-[#00FF94]">todo en uno</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#0A0A0A] border border-[#27272A] p-8 hover:border-[#00FF94]/50 transition-colors duration-300">
              <Target className="w-10 h-10 text-[#00FF94] mb-4" />
              <h3 className="text-xl font-bold mb-2">Generación de Leads</h3>
              <p className="text-[#A1A1AA]">
                Campañas de Google Ads y Meta optimizadas para el sector renovable.
                Solo pagas por resultados.
              </p>
            </div>

            <div className="bg-[#0A0A0A] border border-[#27272A] p-8 hover:border-[#00FF94]/50 transition-colors duration-300">
              <TrendingUp className="w-10 h-10 text-[#00FF94] mb-4" />
              <h3 className="text-xl font-bold mb-2">CRM Automatizado</h3>
              <p className="text-[#A1A1AA]">
                Seguimiento automático de cada lead. Nunca más perderás una venta
                por falta de seguimiento.
              </p>
            </div>

            <div className="bg-[#0A0A0A] border border-[#27272A] p-8 hover:border-[#00FF94]/50 transition-colors duration-300">
              <Users className="w-10 h-10 text-[#00FF94] mb-4" />
              <h3 className="text-xl font-bold mb-2">Equipo Dedicado</h3>
              <p className="text-[#A1A1AA]">
                Estrategas, diseñadores y copywriters especializados en energías
                renovables trabajando para ti.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#27272A] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#00FF94]" />
            <span className="font-bold">EnergyGrowth</span>
          </div>
          <p className="text-sm text-[#52525B]">
            © 2025 EnergyGrowth. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
