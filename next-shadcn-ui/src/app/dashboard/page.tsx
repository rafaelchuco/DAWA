"use client";

import { useMemo, useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertTriangleIcon,
  BriefcaseIcon,
  CalendarIcon,
  CheckCircle2Icon,
  ClockIcon,
  FolderKanbanIcon,
  LayoutDashboardIcon,
  PencilIcon,
  PlusIcon,
  SettingsIcon,
  Trash2Icon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react";

/* ─── Tipos ─── */

type Project = {
  id: number;
  name: string;
  description: string;
  category: string;
  priority: "Baja" | "Media" | "Alta" | "Urgente";
  status: "Planificado" | "En progreso" | "En revisión" | "Completado";
  progress: number;
  memberIds: number[];
};

type TeamMember = {
  userId: number;
  role: string;
  name: string;
  email: string;
  position: string;
  birthdate: string;
  phone: string;
  projectId: number;
  isActive: boolean;
};

type Task = {
  id: number;
  description: string;
  projectId: number;
  status: "Pendiente" | "En progreso" | "Completado";
  priority: "Baja" | "Media" | "Alta" | "Urgente";
  userId: number;
  dateline: string;
};

type Activity = {
  id: number;
  user: string;
  action: string;
  target: string;
  time: string;
};

/* ─── Constantes ─── */

const PROJECT_STATUS = ["Planificado", "En progreso", "En revisión", "Completado"] as const;
const PRIORITIES = ["Baja", "Media", "Alta", "Urgente"] as const;
const TASK_STATUS = ["Pendiente", "En progreso", "Completado"] as const;
const ROLES = [
  { value: "developer", label: "Desarrollador" },
  { value: "designer", label: "Diseñador" },
  { value: "devops", label: "DevOps" },
  { value: "pm", label: "Gerente de Proyecto" },
  { value: "qa", label: "Control de Calidad" },
] as const;

const ROLE_LABELS: Record<string, string> = {
  developer: "Desarrollador",
  designer: "Diseñador",
  devops: "DevOps",
  pm: "Gerente de Proyecto",
  qa: "Control de Calidad",
};

/* ─── Datos iniciales ─── */

const initialProjects: Project[] = [
  {
    id: 1,
    name: "Plataforma E-commerce",
    description: "Plataforma de comercio electrónico desarrollada con Next.js y Stripe.",
    category: "web",
    priority: "Alta",
    status: "En progreso",
    progress: 65,
    memberIds: [1, 2, 5],
  },
  {
    id: 2,
    name: "Aplicación Móvil",
    description: "Aplicación móvil multiplataforma con React Native.",
    category: "mobile",
    priority: "Media",
    status: "En revisión",
    progress: 90,
    memberIds: [3, 5],
  },
  {
    id: 3,
    name: "API Gateway",
    description: "Arquitectura de microservicios con Node.js y Express.",
    category: "backend",
    priority: "Urgente",
    status: "En progreso",
    progress: 45,
    memberIds: [2, 4],
  },
];

const initialTeam: TeamMember[] = [
  {
    userId: 1,
    role: "developer",
    name: "María García",
    email: "maria@empresa.com",
    position: "Desarrolladora Frontend Sr.",
    birthdate: "1996-04-20",
    phone: "+51 999 111 111",
    projectId: 1,
    isActive: true,
  },
  {
    userId: 2,
    role: "developer",
    name: "Juan Pérez",
    email: "juan@empresa.com",
    position: "Desarrollador Backend Sr.",
    birthdate: "1994-10-03",
    phone: "+51 999 222 222",
    projectId: 3,
    isActive: true,
  },
  {
    userId: 3,
    role: "designer",
    name: "Ana López",
    email: "ana@empresa.com",
    position: "Diseñadora UI/UX",
    birthdate: "1998-02-14",
    phone: "+51 999 333 333",
    projectId: 2,
    isActive: false,
  },
  {
    userId: 4,
    role: "devops",
    name: "Carlos Ruiz",
    email: "carlos@empresa.com",
    position: "Ingeniero DevOps",
    birthdate: "1992-11-08",
    phone: "+51 999 444 444",
    projectId: 3,
    isActive: true,
  },
  {
    userId: 5,
    role: "pm",
    name: "Laura Martínez",
    email: "laura@empresa.com",
    position: "Gerente de Proyecto",
    birthdate: "1991-05-17",
    phone: "+51 999 555 555",
    projectId: 1,
    isActive: true,
  },
];

const initialTasks: Task[] = [
  {
    id: 1,
    description: "Implementar módulo de autenticación",
    projectId: 1,
    status: "En progreso",
    priority: "Alta",
    userId: 1,
    dateline: "2026-11-15",
  },
  {
    id: 2,
    description: "Diseñar interfaz de perfil de usuario",
    projectId: 2,
    status: "Pendiente",
    priority: "Media",
    userId: 3,
    dateline: "2026-11-20",
  },
  {
    id: 3,
    description: "Configurar pipeline CI/CD",
    projectId: 3,
    status: "Completado",
    priority: "Alta",
    userId: 4,
    dateline: "2026-11-10",
  },
  {
    id: 4,
    description: "Optimizar consultas SQL de rendimiento",
    projectId: 1,
    status: "En progreso",
    priority: "Urgente",
    userId: 2,
    dateline: "2026-11-12",
  },
  {
    id: 5,
    description: "Documentar endpoints de la API REST",
    projectId: 3,
    status: "Pendiente",
    priority: "Baja",
    userId: 5,
    dateline: "2026-11-25",
  },
];

const initialActivities: Activity[] = [
  { id: 1, user: "María García", action: "completó la tarea", target: "Diseño de interfaz", time: "Hace 5 min" },
  { id: 2, user: "Juan Pérez", action: "comentó en", target: "API Backend", time: "Hace 1 hora" },
  { id: 3, user: "Ana López", action: "creó el proyecto", target: "Aplicación Móvil", time: "Hace 2 horas" },
];

/* ─── Utilidades ─── */

const toDateInput = (date: Date) => date.toISOString().split("T")[0] ?? "";
const prettyDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const priorityColor = (priority: string) => {
  const map: Record<string, string> = {
    Urgente: "bg-red-100 text-red-800 border-red-200",
    Alta: "bg-amber-100 text-amber-800 border-amber-200",
    Media: "bg-blue-100 text-blue-800 border-blue-200",
    Baja: "bg-slate-100 text-slate-700 border-slate-200",
  };
  return map[priority] ?? "bg-slate-100 text-slate-700 border-slate-200";
};

const statusColor = (status: string) => {
  const map: Record<string, string> = {
    Completado: "bg-emerald-100 text-emerald-800 border-emerald-200",
    "En progreso": "bg-blue-100 text-blue-800 border-blue-200",
    "En revisión": "bg-slate-100 text-slate-800 border-slate-300",
    Planificado: "bg-slate-100 text-slate-600 border-slate-200",
    Pendiente: "bg-amber-50 text-amber-700 border-amber-200",
  };
  return map[status] ?? "bg-slate-100 text-slate-600 border-slate-200";
};

const categoryLabel = (cat: string) => {
  const map: Record<string, string> = {
    web: "Desarrollo Web",
    mobile: "Desarrollo Móvil",
    backend: "Backend",
    data: "Datos",
  };
  return map[cat] ?? cat;
};

/* ─── Componente principal ─── */

export default function DashboardPage() {
  /* Estado central */
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [taskPage, setTaskPage] = useState(1);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [settings, setSettings] = useState({
    workspaceName: "DAWA Team",
    timezone: "America/Lima",
    notifications: "all",
    weeklySummary: true,
    autoAssign: false,
  });

  /* Estado de formularios */
  const [projectOpen, setProjectOpen] = useState(false);
  const [projectError, setProjectError] = useState("");
  const [projectDetails, setProjectDetails] = useState<Project | null>(null);
  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    category: "",
    priority: "",
    status: "Planificado",
    progress: 0,
    memberIds: [] as number[],
  });

  const [memberOpen, setMemberOpen] = useState(false);
  const [memberEditId, setMemberEditId] = useState<number | null>(null);
  const [memberError, setMemberError] = useState("");
  const [memberForm, setMemberForm] = useState({
    role: "",
    name: "",
    email: "",
    position: "",
    birthdate: "",
    phone: "",
    projectId: "",
    isActive: true,
  });

  const [taskOpen, setTaskOpen] = useState(false);
  const [taskEditId, setTaskEditId] = useState<number | null>(null);
  const [taskError, setTaskError] = useState("");
  const [taskForm, setTaskForm] = useState({
    description: "",
    projectId: "",
    status: "Pendiente",
    priority: "Media",
    userId: "",
    dateline: "",
  });

  /* Simulación de peticiones */
  const withFakeRequest = async (actionId: string, cb: () => void) => {
    setLoadingAction(actionId);
    await new Promise((resolve) => setTimeout(resolve, 800));
    cb();
    setLoadingAction(null);
  };

  const addActivity = (user: string, action: string, target: string) => {
    setActivities((prev) => [
      { id: Date.now(), user, action, target, time: "Ahora" },
      ...prev.slice(0, 5),
    ]);
  };

  /* Métricas */
  const metrics = useMemo(() => {
    const completedTasks = tasks.filter((task) => task.status === "Completado").length;
    const activeMembers = team.filter((member) => member.isActive).length;
    const progressAverage = Math.round(
      projects.reduce((acc, project) => acc + project.progress, 0) / Math.max(projects.length, 1),
    );
    return {
      totalProjects: projects.length,
      completedTasks,
      activeMembers,
      workedHours: completedTasks * 12 + activeMembers * 8,
      progressAverage,
    };
  }, [projects, tasks, team]);

  /* Paginación */
  const tasksPerPage = 4;
  const totalTaskPages = Math.max(1, Math.ceil(tasks.length / tasksPerPage));
  const safeTaskPage = Math.min(taskPage, totalTaskPages);
  const pagedTasks = useMemo(
    () => tasks.slice((safeTaskPage - 1) * tasksPerPage, safeTaskPage * tasksPerPage),
    [safeTaskPage, tasks],
  );

  /* Helpers de nombre */
  const memberNameById = (id: number) => team.find((m) => m.userId === id)?.name ?? "Sin asignar";
  const projectNameById = (id: number) => projects.find((p) => p.id === id)?.name ?? "Sin proyecto";

  /* CRUD Proyectos */
  const resetProjectForm = () => {
    setProjectForm({ name: "", description: "", category: "", priority: "", status: "Planificado", progress: 0, memberIds: [] });
    setProjectError("");
  };

  const createProject = async () => {
    if (!projectForm.name.trim() || !projectForm.category || !projectForm.priority || projectForm.memberIds.length < 1) {
      setProjectError("Por favor, complete los campos obligatorios: nombre, categoría, prioridad y al menos un miembro.");
      return;
    }
    await withFakeRequest("create-project", () => {
      const progress = Math.max(0, Math.min(100, Number(projectForm.progress)));
      const newProject: Project = {
        id: Date.now(),
        name: projectForm.name.trim(),
        description: projectForm.description.trim() || "Sin descripción",
        category: projectForm.category,
        priority: projectForm.priority as Project["priority"],
        status: projectForm.status as Project["status"],
        progress,
        memberIds: projectForm.memberIds,
      };
      setProjects((prev) => [newProject, ...prev]);
      addActivity("Sistema", "registró el proyecto", newProject.name);
      setProjectOpen(false);
      resetProjectForm();
    });
  };

  const deleteProject = async (project: Project) => {
    if (!window.confirm(`¿Está seguro de eliminar el proyecto "${project.name}"? Esta acción eliminará también sus tareas asociadas.`)) return;
    await withFakeRequest(`delete-project-${project.id}`, () => {
      setProjects((prev) => prev.filter((item) => item.id !== project.id));
      setTasks((prev) => prev.filter((task) => task.projectId !== project.id));
      setTeam((prev) => prev.map((m) => m.projectId === project.id ? { ...m, projectId: 0 } : m));
      addActivity("Sistema", "eliminó el proyecto", project.name);
    });
  };

  /* CRUD Miembros */
  const openMemberDialog = (member?: TeamMember) => {
    setMemberError("");
    if (member) {
      setMemberEditId(member.userId);
      setMemberForm({
        role: member.role,
        name: member.name,
        email: member.email,
        position: member.position,
        birthdate: member.birthdate,
        phone: member.phone,
        projectId: String(member.projectId),
        isActive: member.isActive,
      });
    } else {
      setMemberEditId(null);
      setMemberForm({
        role: "",
        name: "",
        email: "",
        position: "",
        birthdate: "",
        phone: "",
        projectId: projects[0] ? String(projects[0].id) : "",
        isActive: true,
      });
    }
    setMemberOpen(true);
  };

  const saveMember = async () => {
    const { name, email, role, position, birthdate, phone, projectId } = memberForm;
    if (!name.trim() || !email.trim() || !role || !position.trim() || !birthdate || !phone.trim() || !projectId) {
      setMemberError("Complete todos los campos requeridos para registrar el miembro.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setMemberError("Ingrese una dirección de correo electrónico válida.");
      return;
    }
    const actionId = memberEditId ? `update-member-${memberEditId}` : "create-member";
    await withFakeRequest(actionId, () => {
      if (memberEditId) {
        setTeam((prev) =>
          prev.map((member) =>
            member.userId === memberEditId
              ? { ...member, role: role.trim(), name: name.trim(), email: email.trim(), position: position.trim(), birthdate, phone: phone.trim(), projectId: Number(projectId), isActive: memberForm.isActive }
              : member,
          ),
        );
        addActivity("Sistema", "actualizó al miembro", name.trim());
      } else {
        const newMember: TeamMember = {
          userId: Date.now(),
          role: role.trim(),
          name: name.trim(),
          email: email.trim(),
          position: position.trim(),
          birthdate,
          phone: phone.trim(),
          projectId: Number(projectId),
          isActive: memberForm.isActive,
        };
        setTeam((prev) => [newMember, ...prev]);
        addActivity("Sistema", "registró al miembro", newMember.name);
      }
      setMemberOpen(false);
    });
  };

  const deleteMember = async (member: TeamMember) => {
    if (!window.confirm(`¿Está seguro de desvincular a "${member.name}" del equipo? Sus tareas asignadas también serán eliminadas.`)) return;
    await withFakeRequest(`delete-member-${member.userId}`, () => {
      setTeam((prev) => prev.filter((item) => item.userId !== member.userId));
      setTasks((prev) => prev.filter((task) => task.userId !== member.userId));
      setProjects((prev) =>
        prev.map((p) => ({ ...p, memberIds: p.memberIds.filter((id) => id !== member.userId) })),
      );
      addActivity("Sistema", "desvinculó al miembro", member.name);
    });
  };

  /* CRUD Tareas */
  const openTaskDialog = (task?: Task) => {
    setTaskError("");
    if (task) {
      setTaskEditId(task.id);
      setTaskForm({ description: task.description, projectId: String(task.projectId), status: task.status, priority: task.priority, userId: String(task.userId), dateline: task.dateline });
    } else {
      setTaskEditId(null);
      setTaskForm({ description: "", projectId: projects[0] ? String(projects[0].id) : "", status: "Pendiente", priority: "Media", userId: team[0] ? String(team[0].userId) : "", dateline: "" });
    }
    setTaskOpen(true);
  };

  const saveTask = async () => {
    const { description, projectId, status, priority, userId, dateline } = taskForm;
    if (!description.trim() || !projectId || !status || !priority || !userId || !dateline) {
      setTaskError("Todos los campos de la tarea son obligatorios.");
      return;
    }
    const actionId = taskEditId ? `update-task-${taskEditId}` : "create-task";
    await withFakeRequest(actionId, () => {
      if (taskEditId) {
        setTasks((prev) =>
          prev.map((task) =>
            task.id === taskEditId
              ? { ...task, description: description.trim(), projectId: Number(projectId), status: status as Task["status"], priority: priority as Task["priority"], userId: Number(userId), dateline }
              : task,
          ),
        );
        addActivity("Sistema", "actualizó la tarea", description.trim());
      } else {
        const newTask: Task = { id: Date.now(), description: description.trim(), projectId: Number(projectId), status: status as Task["status"], priority: priority as Task["priority"], userId: Number(userId), dateline };
        setTasks((prev) => [newTask, ...prev]);
        addActivity("Sistema", "creó la tarea", newTask.description);
      }
      setTaskPage(1);
      setTaskOpen(false);
    });
  };

  const deleteTask = async (task: Task) => {
    if (!window.confirm(`¿Está seguro de eliminar la tarea "${task.description}"?`)) return;
    await withFakeRequest(`delete-task-${task.id}`, () => {
      const remaining = tasks.filter((item) => item.id !== task.id);
      setTasks(remaining);
      const newTotal = Math.max(1, Math.ceil(remaining.length / tasksPerPage));
      setTaskPage((p) => Math.min(p, newTotal));
      addActivity("Sistema", "eliminó la tarea", task.description);
    });
  };

  /* Configuración */
  const saveSettings = async () => {
    await withFakeRequest("save-settings", () => {
      setSettingsSaved(true);
      addActivity("Sistema", "actualizó la configuración", settings.workspaceName);
      setTimeout(() => setSettingsSaved(false), 3000);
    });
  };

  /* ─── RENDER ─── */
  return (
    <div className="surface-gradient min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* ── Encabezado ── */}
        <header className="glass-header mb-8 rounded-xl p-6 shadow-sm animate-fade-in-up">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <LayoutDashboardIcon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Panel de Gestión
                </h1>
                <p className="text-sm text-muted-foreground">
                  Administre proyectos, equipo y tareas de manera centralizada.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ClockIcon className="h-3.5 w-3.5" />
              <span>
                {new Date().toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </span>
            </div>
          </div>
        </header>

        {/* ── Tabs principales ── */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="glass-header flex h-auto flex-wrap rounded-lg p-1.5 shadow-sm">
            <TabsTrigger value="overview" className="gap-1.5">
              <LayoutDashboardIcon className="h-3.5 w-3.5" />
              Resumen General
            </TabsTrigger>
            <TabsTrigger value="projects" className="gap-1.5">
              <FolderKanbanIcon className="h-3.5 w-3.5" />
              Gestión de Proyectos
            </TabsTrigger>
            <TabsTrigger value="team" className="gap-1.5">
              <UsersIcon className="h-3.5 w-3.5" />
              Equipo de Trabajo
            </TabsTrigger>
            <TabsTrigger value="tasks" className="gap-1.5">
              <BriefcaseIcon className="h-3.5 w-3.5" />
              Administración de Tareas
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-1.5">
              <SettingsIcon className="h-3.5 w-3.5" />
              Configuración
            </TabsTrigger>
          </TabsList>

          {/* ═══════════ TAB: RESUMEN GENERAL ═══════════ */}
          <TabsContent value="overview" className="space-y-6 animate-fade-in-up">
            {/* KPIs */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Proyectos Activos", value: metrics.totalProjects, sub: "Total registrados", icon: FolderKanbanIcon, color: "text-slate-700", bg: "bg-slate-100" },
                { label: "Tareas Completadas", value: metrics.completedTasks, sub: `de ${tasks.length} totales`, icon: CheckCircle2Icon, color: "text-emerald-600", bg: "bg-emerald-50" },
                { label: "Horas Estimadas", value: `${metrics.workedHours}h`, sub: "Cálculo automático", icon: ClockIcon, color: "text-blue-700", bg: "bg-blue-50" },
                { label: "Miembros Activos", value: metrics.activeMembers, sub: `de ${team.length} registrados`, icon: UsersIcon, color: "text-teal-700", bg: "bg-teal-50" },
              ].map((kpi) => (
                <Card key={kpi.label} className="metric-card glass-card shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{kpi.label}</p>
                        <p className="text-3xl font-bold tracking-tight text-foreground">{kpi.value}</p>
                        <p className="text-xs text-muted-foreground">{kpi.sub}</p>
                      </div>
                      <div className={`flex h-10 w-10 items-center justify-center rounded-md ${kpi.bg}`}>
                        <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Progreso promedio + Actividad reciente */}
            <div className="grid gap-6 lg:grid-cols-5">
              <Card className="glass-card shadow-sm lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <TrendingUpIcon className="h-4 w-4 text-primary" />
                    Progreso General
                  </CardTitle>
                  <CardDescription>Promedio de avance de todos los proyectos.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="text-center">
                    <p className="text-5xl font-bold text-primary">{metrics.progressAverage}%</p>
                    <p className="mt-1 text-sm text-muted-foreground">Avance promedio</p>
                  </div>
                  <div className="space-y-3">
                    {projects.map((project) => (
                      <div key={project.id} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-foreground">{project.name}</span>
                          <span className="text-xs font-semibold text-muted-foreground">{project.progress}%</span>
                        </div>
                        <div className="progress-bar-track h-2">
                          <div className="progress-bar-fill h-full" style={{ width: `${Math.min(100, Math.max(0, project.progress))}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card shadow-sm lg:col-span-3">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <ClockIcon className="h-4 w-4 text-primary" />
                    Actividad Reciente
                  </CardTitle>
                  <CardDescription>Registro de las últimas operaciones realizadas en el sistema.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-4 rounded-lg border border-border/50 bg-muted/30 px-4 py-3 transition-colors hover:bg-muted/50">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">{activity.user[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">{activity.user}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {activity.action} <span className="font-semibold text-foreground/80">{activity.target}</span>
                        </p>
                      </div>
                      <span className="shrink-0 text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ═══════════ TAB: PROYECTOS ═══════════ */}
          <TabsContent value="projects" className="space-y-6 animate-fade-in-up">
            <Card className="glass-card shadow-sm">
              <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <FolderKanbanIcon className="h-4 w-4 text-primary" />
                    Proyectos Registrados
                  </CardTitle>
                  <CardDescription>Administre el portafolio de proyectos de la organización.</CardDescription>
                </div>
                <Dialog open={projectOpen} onOpenChange={setProjectOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2">
                      <PlusIcon className="h-4 w-4" />
                      Nuevo Proyecto
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[620px]">
                    <DialogHeader>
                      <DialogTitle>Registrar Nuevo Proyecto</DialogTitle>
                      <DialogDescription>Complete los datos requeridos para dar de alta un nuevo proyecto.</DialogDescription>
                    </DialogHeader>
                    {projectError ? (
                      <Alert variant="destructive">
                        <AlertTriangleIcon className="h-4 w-4" />
                        <AlertTitle>Validación requerida</AlertTitle>
                        <AlertDescription>{projectError}</AlertDescription>
                      </Alert>
                    ) : null}
                    <div className="grid gap-4 py-2">
                      <div className="grid gap-2">
                        <Label>Nombre del proyecto <span className="text-destructive">*</span></Label>
                        <Input placeholder="Ej: Sistema de Facturación" value={projectForm.name} onChange={(e) => setProjectForm((prev) => ({ ...prev, name: e.target.value }))} />
                      </div>
                      <div className="grid gap-2">
                        <Label>Descripción</Label>
                        <Input placeholder="Breve descripción del alcance del proyecto" value={projectForm.description} onChange={(e) => setProjectForm((prev) => ({ ...prev, description: e.target.value }))} />
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                          <Label>Categoría <span className="text-destructive">*</span></Label>
                          <Select value={projectForm.category} onValueChange={(v) => setProjectForm((prev) => ({ ...prev, category: v }))}>
                            <SelectTrigger><SelectValue placeholder="Seleccione" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="web">Desarrollo Web</SelectItem>
                              <SelectItem value="mobile">Desarrollo Móvil</SelectItem>
                              <SelectItem value="backend">Backend</SelectItem>
                              <SelectItem value="data">Datos</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label>Prioridad <span className="text-destructive">*</span></Label>
                          <Select value={projectForm.priority} onValueChange={(v) => setProjectForm((prev) => ({ ...prev, priority: v }))}>
                            <SelectTrigger><SelectValue placeholder="Seleccione" /></SelectTrigger>
                            <SelectContent>
                              {PRIORITIES.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                          <Label>Estado</Label>
                          <Select value={projectForm.status} onValueChange={(v) => setProjectForm((prev) => ({ ...prev, status: v }))}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {PROJECT_STATUS.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label>Progreso (%)</Label>
                          <Input type="number" min={0} max={100} value={projectForm.progress} onChange={(e) => setProjectForm((prev) => ({ ...prev, progress: Number(e.target.value) || 0 }))} />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label>Asignar miembros del equipo <span className="text-destructive">*</span></Label>
                        <div className="max-h-36 space-y-2 overflow-y-auto rounded-lg border border-border/60 bg-muted/20 p-3">
                          {team.map((member) => (
                            <label key={member.userId} className="flex items-center gap-2.5 text-sm">
                              <Checkbox
                                checked={projectForm.memberIds.includes(member.userId)}
                                onCheckedChange={(checked) =>
                                  setProjectForm((prev) => ({
                                    ...prev,
                                    memberIds: checked
                                      ? [...prev.memberIds, member.userId]
                                      : prev.memberIds.filter((id) => id !== member.userId),
                                  }))
                                }
                              />
                              <span className="font-medium">{member.name}</span>
                              <span className="text-muted-foreground">— {member.position}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => { setProjectOpen(false); resetProjectForm(); }}>Cancelar</Button>
                      <Button onClick={createProject} disabled={loadingAction === "create-project"}>
                        {loadingAction === "create-project" ? <Spinner className="mr-2" /> : null}
                        Registrar Proyecto
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <Card key={project.id} className="group relative overflow-hidden border-border/60 transition-all hover:shadow-md">
                    <div className="absolute inset-x-0 top-0 h-1 bg-primary/70" />
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1.5">
                          <CardTitle className="text-base">{project.name}</CardTitle>
                          <CardDescription className="line-clamp-2 text-xs">{project.description}</CardDescription>
                        </div>
                        <span className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold ${statusColor(project.status)}`}>
                          {project.status}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold ${priorityColor(project.priority)}`}>
                          {project.priority}
                        </span>
                        <Badge variant="outline" className="text-[10px]">{categoryLabel(project.category)}</Badge>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">{project.memberIds.length} miembro{project.memberIds.length !== 1 ? "s" : ""}</span>
                          <span className="font-semibold text-foreground">{project.progress}%</span>
                        </div>
                        <div className="progress-bar-track h-1.5">
                          <div className="progress-bar-fill h-full" style={{ width: `${Math.min(100, Math.max(0, project.progress))}%` }} />
                        </div>
                      </div>
                      <div className="flex gap-2 pt-1">
                        <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={() => setProjectDetails(project)}>
                          Ver detalle
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          className="gap-1.5 text-xs"
                          onClick={() => void deleteProject(project)}
                          disabled={loadingAction === `delete-project-${project.id}`}
                        >
                          {loadingAction === `delete-project-${project.id}` ? <Spinner className="mr-1" /> : <Trash2Icon className="h-3.5 w-3.5" />}
                          Eliminar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            {/* Diálogo de detalle del proyecto */}
            <Dialog open={!!projectDetails} onOpenChange={(open) => !open && setProjectDetails(null)}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{projectDetails?.name}</DialogTitle>
                  <DialogDescription>Información detallada del proyecto seleccionado.</DialogDescription>
                </DialogHeader>
                {projectDetails ? (
                  <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-lg bg-muted/40 px-3 py-2">
                        <p className="text-xs font-semibold uppercase text-muted-foreground">Estado</p>
                        <p className="font-medium">{projectDetails.status}</p>
                      </div>
                      <div className="rounded-lg bg-muted/40 px-3 py-2">
                        <p className="text-xs font-semibold uppercase text-muted-foreground">Prioridad</p>
                        <p className="font-medium">{projectDetails.priority}</p>
                      </div>
                      <div className="rounded-lg bg-muted/40 px-3 py-2">
                        <p className="text-xs font-semibold uppercase text-muted-foreground">Categoría</p>
                        <p className="font-medium">{categoryLabel(projectDetails.category)}</p>
                      </div>
                      <div className="rounded-lg bg-muted/40 px-3 py-2">
                        <p className="text-xs font-semibold uppercase text-muted-foreground">Progreso</p>
                        <p className="font-medium">{projectDetails.progress}%</p>
                      </div>
                    </div>
                    <div className="rounded-lg bg-muted/40 px-3 py-2">
                      <p className="text-xs font-semibold uppercase text-muted-foreground">Descripción</p>
                      <p className="mt-0.5">{projectDetails.description}</p>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Miembros asignados</p>
                      <div className="flex flex-wrap gap-2">
                        {projectDetails.memberIds.map((memberId) => (
                          <Badge key={memberId} variant="secondary">{memberNameById(memberId)}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* ═══════════ TAB: EQUIPO ═══════════ */}
          <TabsContent value="team" className="space-y-6 animate-fade-in-up">
            <Card className="glass-card shadow-sm">
              <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <UsersIcon className="h-4 w-4 text-primary" />
                    Directorio del Equipo
                  </CardTitle>
                  <CardDescription>Gestione los miembros del equipo de trabajo.</CardDescription>
                </div>
                <Button className="gap-2" onClick={() => openMemberDialog()}>
                  <PlusIcon className="h-4 w-4" />
                  Registrar Miembro
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {team.map((member) => (
                  <div key={member.userId} className="group flex flex-col gap-4 rounded-xl border border-border/50 bg-card/80 p-4 transition-all hover:border-primary/20 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-11 w-11 ring-2 ring-border/50">
                        <AvatarImage src={`https://i.pravatar.cc/100?u=${member.email}`} alt={member.name} />
                        <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">{member.name.split(" ").map((p) => p[0]).join("")}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.position}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {member.email} · {member.phone}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Proyecto: <span className="font-medium text-foreground/80">{projectNameById(member.projectId)}</span>
                          {" · "}Rol: <span className="font-medium text-foreground/80">{ROLE_LABELS[member.role] ?? member.role}</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${member.isActive ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"}`}>
                        {member.isActive ? "Activo" : "Inactivo"}
                      </span>
                      <Button size="sm" variant="outline" className="gap-1.5 text-xs" onClick={() => openMemberDialog(member)}>
                        <PencilIcon className="h-3 w-3" />
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="gap-1.5 text-xs"
                        onClick={() => void deleteMember(member)}
                        disabled={loadingAction === `delete-member-${member.userId}`}
                      >
                        {loadingAction === `delete-member-${member.userId}` ? <Spinner className="mr-1" /> : <Trash2Icon className="h-3 w-3" />}
                        Eliminar
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Diálogo Crear / Editar Miembro */}
            <Dialog open={memberOpen} onOpenChange={setMemberOpen}>
              <DialogContent className="sm:max-w-[640px]">
                <DialogHeader>
                  <DialogTitle>{memberEditId ? "Editar Miembro" : "Registrar Nuevo Miembro"}</DialogTitle>
                  <DialogDescription>Complete la información del colaborador para vincularlo al equipo.</DialogDescription>
                </DialogHeader>
                {memberError ? (
                  <Alert variant="destructive">
                    <AlertTriangleIcon className="h-4 w-4" />
                    <AlertTitle>Validación requerida</AlertTitle>
                    <AlertDescription>{memberError}</AlertDescription>
                  </Alert>
                ) : null}
                <div className="grid gap-4 py-2">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <Label>Nombre completo <span className="text-destructive">*</span></Label>
                      <Input placeholder="Ej: Ana García" value={memberForm.name} onChange={(e) => setMemberForm((prev) => ({ ...prev, name: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label>Correo electrónico <span className="text-destructive">*</span></Label>
                      <Input type="email" placeholder="correo@empresa.com" value={memberForm.email} onChange={(e) => setMemberForm((prev) => ({ ...prev, email: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label>Rol <span className="text-destructive">*</span></Label>
                      <Select value={memberForm.role} onValueChange={(v) => setMemberForm((prev) => ({ ...prev, role: v }))}>
                        <SelectTrigger><SelectValue placeholder="Seleccione un rol" /></SelectTrigger>
                        <SelectContent>
                          {ROLES.map((r) => (<SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Cargo <span className="text-destructive">*</span></Label>
                      <Input placeholder="Ej: Desarrollador Frontend Sr." value={memberForm.position} onChange={(e) => setMemberForm((prev) => ({ ...prev, position: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label>Teléfono <span className="text-destructive">*</span></Label>
                      <Input placeholder="+51 999 999 999" value={memberForm.phone} onChange={(e) => setMemberForm((prev) => ({ ...prev, phone: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label>Proyecto asignado <span className="text-destructive">*</span></Label>
                      <Select value={memberForm.projectId} onValueChange={(v) => setMemberForm((prev) => ({ ...prev, projectId: v }))}>
                        <SelectTrigger><SelectValue placeholder="Seleccione un proyecto" /></SelectTrigger>
                        <SelectContent>
                          {projects.map((p) => (<SelectItem key={p.id} value={String(p.id)}>{p.name}</SelectItem>))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label>Fecha de nacimiento <span className="text-destructive">*</span></Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="justify-start font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                          {memberForm.birthdate ? prettyDate(memberForm.birthdate) : "Seleccione una fecha"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={memberForm.birthdate ? new Date(`${memberForm.birthdate}T00:00:00`) : undefined}
                          onSelect={(date) => date && setMemberForm((prev) => ({ ...prev, birthdate: toDateInput(date) }))}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/20 px-4 py-3">
                    <div>
                      <p className="text-sm font-medium">Estado del miembro</p>
                      <p className="text-xs text-muted-foreground">Defina si el colaborador se encuentra activo en el equipo.</p>
                    </div>
                    <Switch
                      checked={memberForm.isActive}
                      onCheckedChange={(checked) => setMemberForm((prev) => ({ ...prev, isActive: Boolean(checked) }))}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setMemberOpen(false)}>Cancelar</Button>
                  <Button onClick={saveMember} disabled={loadingAction === "create-member" || loadingAction?.startsWith("update-member-")}>
                    {loadingAction === "create-member" || loadingAction?.startsWith("update-member-") ? <Spinner className="mr-2" /> : null}
                    {memberEditId ? "Guardar Cambios" : "Registrar Miembro"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* ═══════════ TAB: TAREAS ═══════════ */}
          <TabsContent value="tasks" className="space-y-6 animate-fade-in-up">
            <Card className="glass-card shadow-sm">
              <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <BriefcaseIcon className="h-4 w-4 text-primary" />
                    Registro de Tareas
                  </CardTitle>
                  <CardDescription>Administre las tareas asignadas a los miembros del equipo.</CardDescription>
                </div>
                <Button className="gap-2" onClick={() => openTaskDialog()}>
                  <PlusIcon className="h-4 w-4" />
                  Nueva Tarea
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="overflow-hidden rounded-xl border border-border/60">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/30 hover:bg-muted/30">
                        <TableHead className="font-semibold">Descripción</TableHead>
                        <TableHead className="font-semibold">Proyecto</TableHead>
                        <TableHead className="font-semibold">Estado</TableHead>
                        <TableHead className="font-semibold">Prioridad</TableHead>
                        <TableHead className="font-semibold">Responsable</TableHead>
                        <TableHead className="font-semibold">Fecha límite</TableHead>
                        <TableHead className="text-right font-semibold">Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pagedTasks.map((task) => (
                        <TableRow key={task.id} className="transition-colors">
                          <TableCell className="font-medium">{task.description}</TableCell>
                          <TableCell className="text-muted-foreground">{projectNameById(task.projectId)}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold ${statusColor(task.status)}`}>
                              {task.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold ${priorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                          </TableCell>
                          <TableCell className="text-muted-foreground">{memberNameById(task.userId)}</TableCell>
                          <TableCell className="text-muted-foreground">{prettyDate(task.dateline)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button variant="ghost" size="sm" className="gap-1 text-xs" onClick={() => openTaskDialog(task)}>
                                <PencilIcon className="h-3 w-3" />
                                Editar
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                className="gap-1 text-xs"
                                onClick={() => void deleteTask(task)}
                                disabled={loadingAction === `delete-task-${task.id}`}
                              >
                                {loadingAction === `delete-task-${task.id}` ? <Spinner className="mr-1" /> : <Trash2Icon className="h-3 w-3" />}
                                Eliminar
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                      {pagedTasks.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="py-8 text-center text-sm text-muted-foreground">
                            No se encontraron tareas registradas.
                          </TableCell>
                        </TableRow>
                      ) : null}
                    </TableBody>
                  </Table>
                </div>

                {totalTaskPages > 1 ? (
                  <Pagination className="justify-end">
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          href="#"
                          text="Anterior"
                          onClick={(e) => { e.preventDefault(); setTaskPage((prev) => Math.max(1, prev - 1)); }}
                        />
                      </PaginationItem>
                      {Array.from({ length: totalTaskPages }, (_, i) => i + 1).map((num) => (
                        <PaginationItem key={num}>
                          <PaginationLink
                            href="#"
                            isActive={safeTaskPage === num}
                            onClick={(e) => { e.preventDefault(); setTaskPage(num); }}
                          >
                            {num}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      <PaginationItem>
                        <PaginationNext
                          href="#"
                          text="Siguiente"
                          onClick={(e) => { e.preventDefault(); setTaskPage((prev) => Math.min(totalTaskPages, prev + 1)); }}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                ) : null}
              </CardContent>
            </Card>

            {/* Diálogo Crear / Editar Tarea */}
            <Dialog open={taskOpen} onOpenChange={setTaskOpen}>
              <DialogContent className="sm:max-w-[640px]">
                <DialogHeader>
                  <DialogTitle>{taskEditId ? "Editar Tarea" : "Registrar Nueva Tarea"}</DialogTitle>
                  <DialogDescription>Complete la información requerida para la tarea.</DialogDescription>
                </DialogHeader>
                {taskError ? (
                  <Alert variant="destructive">
                    <AlertTriangleIcon className="h-4 w-4" />
                    <AlertTitle>Validación requerida</AlertTitle>
                    <AlertDescription>{taskError}</AlertDescription>
                  </Alert>
                ) : null}
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label>Descripción de la tarea <span className="text-destructive">*</span></Label>
                    <Input placeholder="Ej: Implementar módulo de reportes" value={taskForm.description} onChange={(e) => setTaskForm((prev) => ({ ...prev, description: e.target.value }))} />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <Label>Proyecto <span className="text-destructive">*</span></Label>
                      <Select value={taskForm.projectId} onValueChange={(v) => setTaskForm((prev) => ({ ...prev, projectId: v }))}>
                        <SelectTrigger><SelectValue placeholder="Seleccione" /></SelectTrigger>
                        <SelectContent>
                          {projects.map((p) => (<SelectItem key={p.id} value={String(p.id)}>{p.name}</SelectItem>))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Responsable <span className="text-destructive">*</span></Label>
                      <Select value={taskForm.userId} onValueChange={(v) => setTaskForm((prev) => ({ ...prev, userId: v }))}>
                        <SelectTrigger><SelectValue placeholder="Seleccione" /></SelectTrigger>
                        <SelectContent>
                          {team.map((m) => (<SelectItem key={m.userId} value={String(m.userId)}>{m.name}</SelectItem>))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Estado <span className="text-destructive">*</span></Label>
                      <Select value={taskForm.status} onValueChange={(v) => setTaskForm((prev) => ({ ...prev, status: v as Task["status"] }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {TASK_STATUS.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Prioridad <span className="text-destructive">*</span></Label>
                      <Select value={taskForm.priority} onValueChange={(v) => setTaskForm((prev) => ({ ...prev, priority: v as Task["priority"] }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {PRIORITIES.map((p) => (<SelectItem key={p} value={p}>{p}</SelectItem>))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label>Fecha límite <span className="text-destructive">*</span></Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="justify-start font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                          {taskForm.dateline ? prettyDate(taskForm.dateline) : "Seleccione la fecha límite"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={taskForm.dateline ? new Date(`${taskForm.dateline}T00:00:00`) : undefined}
                          onSelect={(date) => date && setTaskForm((prev) => ({ ...prev, dateline: toDateInput(date) }))}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setTaskOpen(false)}>Cancelar</Button>
                  <Button onClick={saveTask} disabled={loadingAction === "create-task" || loadingAction?.startsWith("update-task-")}>
                    {loadingAction === "create-task" || loadingAction?.startsWith("update-task-") ? <Spinner className="mr-2" /> : null}
                    {taskEditId ? "Guardar Cambios" : "Registrar Tarea"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* ═══════════ TAB: CONFIGURACIÓN ═══════════ */}
          <TabsContent value="settings" className="space-y-6 animate-fade-in-up">
            <Card className="glass-card shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <SettingsIcon className="h-4 w-4 text-primary" />
                  Configuración del Sistema
                </CardTitle>
                <CardDescription>Administre las preferencias generales del espacio de trabajo.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {settingsSaved ? (
                  <Alert className="border-emerald-200 bg-emerald-50 text-emerald-800">
                    <CheckCircle2Icon className="h-4 w-4 text-emerald-600" />
                    <AlertTitle>Configuración guardada</AlertTitle>
                    <AlertDescription>Los cambios fueron aplicados correctamente.</AlertDescription>
                  </Alert>
                ) : null}

                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-foreground">Información General</h3>
                  <p className="text-xs text-muted-foreground">Datos principales del espacio de trabajo.</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label>Nombre del espacio de trabajo</Label>
                    <Input value={settings.workspaceName} onChange={(e) => setSettings((prev) => ({ ...prev, workspaceName: e.target.value }))} />
                  </div>
                  <div className="grid gap-2">
                    <Label>Zona horaria</Label>
                    <Select value={settings.timezone} onValueChange={(v) => setSettings((prev) => ({ ...prev, timezone: v }))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/Lima">América/Lima (GMT-5)</SelectItem>
                        <SelectItem value="America/Bogota">América/Bogotá (GMT-5)</SelectItem>
                        <SelectItem value="America/Mexico_City">América/Ciudad de México (GMT-6)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border-t border-border/50 pt-6">
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-foreground">Notificaciones</h3>
                    <p className="text-xs text-muted-foreground">Configure cómo recibir alertas del sistema.</p>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label>Nivel de notificaciones</Label>
                    <Select value={settings.notifications} onValueChange={(v) => setSettings((prev) => ({ ...prev, notifications: v }))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todas las notificaciones</SelectItem>
                        <SelectItem value="important">Solo notificaciones importantes</SelectItem>
                        <SelectItem value="none">Sin notificaciones</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/20 px-4 py-3">
                    <div>
                      <p className="text-sm font-medium">Resumen semanal por correo</p>
                      <p className="text-xs text-muted-foreground">Reciba un informe consolidado cada lunes.</p>
                    </div>
                    <Switch
                      checked={settings.weeklySummary}
                      onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, weeklySummary: Boolean(checked) }))}
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/20 px-4 py-3">
                    <div>
                      <p className="text-sm font-medium">Autoasignación de tareas</p>
                      <p className="text-xs text-muted-foreground">Asigne tareas automáticamente según el rol del miembro.</p>
                    </div>
                    <Switch
                      checked={settings.autoAssign}
                      onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, autoAssign: Boolean(checked) }))}
                    />
                  </div>
                </div>

                <div className="flex justify-end border-t border-border/50 pt-4">
                  <Button onClick={saveSettings} disabled={loadingAction === "save-settings"} className="gap-2">
                    {loadingAction === "save-settings" ? <Spinner className="mr-1" /> : null}
                    Guardar Configuración
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
