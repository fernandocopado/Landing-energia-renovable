import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Zap, Lock, Mail, ArrowRight } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error("Por favor, completa todos los campos");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post(`${API}/auth/login`, formData);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userEmail", response.data.email);
      toast.success("¡Bienvenido!");
      navigate("/admin");
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error("Credenciales incorrectas");
      } else {
        toast.error("Error al iniciar sesión");
      }
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative">
      {/* Background glow */}
      <div className="hero-glow absolute inset-0 pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Zap className="w-10 h-10 text-[#00FF94]" />
            <span className="font-bold text-2xl tracking-tight">EnergyGrowth</span>
          </div>
          <p className="text-[#A1A1AA]">Accede al panel de administración</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="bg-[#0A0A0A] border border-[#27272A] p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#00FF94]/10 rounded-sm flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#00FF94]" />
            </div>
            <h1 className="text-xl font-bold">Iniciar Sesión</h1>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-[#A1A1AA] mb-2 block">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#52525B]" />
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-[#121212] border-[#27272A] focus:border-[#00FF94] h-12 pl-11"
                  data-testid="login-email"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-[#A1A1AA] mb-2 block">
                Contraseña
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#52525B]" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="bg-[#121212] border-[#27272A] focus:border-[#00FF94] h-12 pl-11"
                  data-testid="login-password"
                />
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full mt-6 bg-[#00FF94] text-black hover:bg-[#00CC76] font-bold btn-glow h-12"
            data-testid="login-submit"
          >
            {isLoading ? "Accediendo..." : "Acceder al CRM"}
            {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </form>

        {/* Back link */}
        <div className="text-center mt-6">
          <a href="/" className="text-sm text-[#A1A1AA] hover:text-[#00FF94] transition-colors">
            ← Volver a la página principal
          </a>
        </div>
      </div>
    </div>
  );
}
