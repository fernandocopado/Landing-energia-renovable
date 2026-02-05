import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThankYouPage() {
  useEffect(() => {
    // Push conversion event to GTM dataLayer
    if (window.dataLayer) {
      window.dataLayer.push({
        event: "form_submission",
        formType: "lead_capture",
      });
    }
  }, []);

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Hero Glow */}
      <div className="hero-glow absolute inset-0 pointer-events-none" />

      {/* Header */}
      <header className="glass fixed top-0 left-0 right-0 z-50 border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-[#00FF94]" />
            <span className="font-bold text-xl tracking-tight">EnergyGrowth</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 pt-24 pb-20 relative z-10">
        <div className="max-w-xl text-center animate-fade-in-up">
          {/* Success Icon */}
          <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#00FF94]/10 border-2 border-[#00FF94] flex items-center justify-center animate-pulse-glow">
            <CheckCircle2 className="w-12 h-12 text-[#00FF94]" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-black mb-6" data-testid="thank-you-heading">
            ¡Solicitud <span className="text-[#00FF94]">recibida</span>!
          </h1>

          <p className="text-xl text-[#A1A1AA] mb-8">
            Hemos recibido tu solicitud. Tu estrategia personalizada está en camino.
          </p>

          <div className="bg-[#0A0A0A] border border-[#27272A] p-8 mb-8 text-left">
            <h2 className="text-lg font-bold mb-4">¿Qué pasa ahora?</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#00FF94] text-black flex items-center justify-center text-sm font-bold flex-shrink-0">
                  1
                </span>
                <span className="text-[#A1A1AA]">
                  Nuestro equipo analizará tu negocio y sector
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#00FF94] text-black flex items-center justify-center text-sm font-bold flex-shrink-0">
                  2
                </span>
                <span className="text-[#A1A1AA]">
                  Prepararemos una estrategia de marketing personalizada
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#00FF94] text-black flex items-center justify-center text-sm font-bold flex-shrink-0">
                  3
                </span>
                <span className="text-[#A1A1AA]">
                  Te contactaremos en las próximas 24-48 horas
                </span>
              </li>
            </ul>
          </div>

          <Link to="/">
            <Button
              data-testid="btn-back-home"
              className="bg-[#00FF94] text-black hover:bg-[#00CC76] font-bold btn-glow"
            >
              Volver al inicio
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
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
