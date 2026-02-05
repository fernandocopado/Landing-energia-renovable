import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Zap,
  RefreshCw,
  Building2,
  Mail,
  Phone,
  Globe,
  Calendar,
  Trash2,
  LogOut,
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const COLUMNS = [
  { id: "nuevo_lead", label: "Nuevo Lead", color: "#3B82F6" },
  { id: "cualificado", label: "Cualificado", color: "#8B5CF6" },
  { id: "reunion_agendada", label: "Reunión Agendada", color: "#F59E0B" },
  { id: "propuesta_enviada", label: "Propuesta Enviada", color: "#EC4899" },
  { id: "cierre_ganado", label: "Cierre/Ganado", color: "#00FF94" },
];

const SERVICE_LABELS = {
  placas_solares: "Placas Solares",
  cargadores_ev: "Cargadores EV",
  aerotermia: "Aerotermia",
  otro: "Otro",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/login");
    toast.success("Sesión cerrada");
  };

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/leads`);
      setLeads(response.data);
    } catch (error) {
      toast.error("Error al cargar los leads");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const updateLeadStatus = async (leadId, newStatus) => {
    try {
      await axios.patch(`${API}/leads/${leadId}/status`, { status: newStatus });
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId ? { ...lead, status: newStatus } : lead
        )
      );
      toast.success("Estado actualizado");
    } catch (error) {
      toast.error("Error al actualizar el estado");
      console.error(error);
    }
  };

  const deleteLead = async (leadId) => {
    if (!window.confirm("¿Estás seguro de eliminar este lead?")) return;
    try {
      await axios.delete(`${API}/leads/${leadId}`);
      setLeads((prev) => prev.filter((lead) => lead.id !== leadId));
      toast.success("Lead eliminado");
    } catch (error) {
      toast.error("Error al eliminar el lead");
      console.error(error);
    }
  };

  const getLeadsByStatus = (status) => {
    return leads.filter((lead) => lead.status === status);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Header */}
      <header className="glass fixed top-0 left-0 right-0 z-50 border-b border-[#27272A]">
        <div className="max-w-full mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-[#00FF94]" />
            <span className="font-bold text-xl tracking-tight">EnergyGrowth</span>
            <span className="text-[#52525B] ml-2">/ CRM</span>
          </Link>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchLeads}
              disabled={loading}
              data-testid="btn-refresh-leads"
              className="border-[#27272A] hover:border-[#00FF94] hover:text-[#00FF94] bg-transparent"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Actualizar
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              data-testid="btn-logout"
              className="border-[#27272A] hover:border-red-500 hover:text-red-500 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Salir
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-8 px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {COLUMNS.map((column) => {
            const count = getLeadsByStatus(column.id).length;
            return (
              <div
                key={column.id}
                className="bg-[#0A0A0A] border border-[#27272A] p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: column.color }}
                  />
                  <span className="text-sm text-[#A1A1AA]">{column.label}</span>
                </div>
                <p className="text-2xl font-bold" style={{ color: column.color }}>
                  {count}
                </p>
              </div>
            );
          })}
        </div>

        {/* Kanban Board */}
        <div className="overflow-x-auto">
          <div className="flex gap-4 min-w-max pb-4" data-testid="kanban-board">
            {COLUMNS.map((column) => (
              <div
                key={column.id}
                className="w-80 flex-shrink-0"
                data-testid={`column-${column.id}`}
              >
                {/* Column Header */}
                <div
                  className="flex items-center gap-2 mb-4 pb-3 border-b"
                  style={{ borderColor: column.color }}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: column.color }}
                  />
                  <span className="font-bold">{column.label}</span>
                  <span className="text-sm text-[#52525B] ml-auto">
                    {getLeadsByStatus(column.id).length}
                  </span>
                </div>

                {/* Cards */}
                <ScrollArea className="h-[calc(100vh-280px)]">
                  <div className="space-y-3 pr-2">
                    {getLeadsByStatus(column.id).map((lead) => (
                      <div
                        key={lead.id}
                        className="kanban-card bg-[#0A0A0A] border border-[#27272A] p-4"
                        style={{ borderLeftColor: column.color }}
                        data-testid={`lead-card-${lead.id}`}
                      >
                        {/* Company */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-[#00FF94]" />
                            <span className="font-bold text-sm truncate max-w-[180px]">
                              {lead.company_name}
                            </span>
                          </div>
                          <button
                            onClick={() => deleteLead(lead.id)}
                            className="text-[#52525B] hover:text-red-500 transition-colors"
                            data-testid={`btn-delete-${lead.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Service Badge */}
                        <div className="mb-3">
                          <span className="inline-block px-2 py-1 text-xs bg-[#121212] border border-[#27272A] text-[#A1A1AA]">
                            {SERVICE_LABELS[lead.main_service] || lead.main_service}
                          </span>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-2 text-sm text-[#A1A1AA]">
                          <p className="truncate">{lead.contact_name}</p>
                          <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3" />
                            <span className="truncate">{lead.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-3 h-3" />
                            <span>{lead.phone}</span>
                          </div>
                          {lead.website && (
                            <div className="flex items-center gap-2">
                              <Globe className="w-3 h-3" />
                              <a
                                href={lead.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="truncate hover:text-[#00FF94] transition-colors"
                              >
                                {lead.website}
                              </a>
                            </div>
                          )}
                        </div>

                        {/* Date */}
                        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#27272A] text-xs text-[#52525B]">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(lead.created_at)}</span>
                        </div>

                        {/* Status Selector */}
                        <div className="mt-3">
                          <Select
                            value={lead.status}
                            onValueChange={(value) => updateLeadStatus(lead.id, value)}
                          >
                            <SelectTrigger
                              className="h-8 text-xs bg-[#121212] border-[#27272A]"
                              data-testid={`status-select-${lead.id}`}
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#0A0A0A] border-[#27272A]">
                              {COLUMNS.map((col) => (
                                <SelectItem
                                  key={col.id}
                                  value={col.id}
                                  className="text-xs"
                                >
                                  <div className="flex items-center gap-2">
                                    <div
                                      className="w-2 h-2 rounded-full"
                                      style={{ backgroundColor: col.color }}
                                    />
                                    {col.label}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    ))}

                    {getLeadsByStatus(column.id).length === 0 && (
                      <div className="text-center py-8 text-[#52525B]">
                        <p className="text-sm">Sin leads</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
