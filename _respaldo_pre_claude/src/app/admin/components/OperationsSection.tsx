'use client';

import { useState, type FormEvent } from 'react';
import { Briefcase, CheckSquare, Plus, Users } from 'lucide-react';
import { useAdminData } from './AdminDataContext';
import { Button } from '@/components/ui/Button';
import type { ProjectStatus, TaskStatus } from '@/types/platform';

const PROJECT_STATUSES: ProjectStatus[] = [
  'descubrimiento',
  'planificacion',
  'diseno',
  'desarrollo',
  'revision',
  'entregado',
  'en_pausa',
  'cancelado',
];

const TASK_STATUSES: TaskStatus[] = ['pendiente', 'en_progreso', 'bloqueada', 'completada'];

export function OperationsSection() {
  const { data, mutate } = useAdminData();
  const [prjName, setPrjName] = useState('');
  const [prjClientId, setPrjClientId] = useState('');
  const [prjService, setPrjService] = useState('Sitio web / Plataforma');
  const [prjScope, setPrjScope] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskProjectId, setTaskProjectId] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!data) return null;

  const handleCreateProject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);
    const res = await mutate('POST', {
      resource: 'project',
      name: prjName,
      clientId: prjClientId,
      serviceType: prjService,
      scopeSummary: prjScope,
    });
    if (!res.ok) {
      setFeedback(res.error ?? 'Error al crear proyecto.');
      return;
    }
    setPrjName('');
    setPrjScope('');
  };

  const handleCreateTask = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);
    const targetProject = taskProjectId || data.projects[0]?.id || '';
    const res = await mutate('POST', {
      resource: 'task',
      projectId: targetProject,
      title: taskTitle,
    });
    if (!res.ok) {
      setFeedback(res.error ?? 'Error al crear tarea.');
      return;
    }
    setTaskTitle('');
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-600 dark:text-red-300">
          {feedback}
        </div>
      )}

      {/* Clientes */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-[var(--accent-tech)]" />
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Clientes convertidos ({data.clients.length})
          </h2>
        </div>
        {data.clients.length === 0 ? (
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            Aún no hay clientes convertidos. Convierte cualquier lead desde CRM Leads para crearlo aquí.
          </p>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.clients.map((cli) => (
              <div
                key={cli.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs"
              >
                <p className="font-semibold text-[var(--text-primary)]">{cli.name}</p>
                <p className="mt-0.5 text-[var(--text-secondary)]">
                  {cli.organization || 'Cuenta directa'} · {cli.contact}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">{cli.id}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Proyectos */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleCreateProject}
          className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-[var(--accent-ai)]" />
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
              Nuevo proyecto ERP
            </h2>
          </div>
          <input
            type="text"
            required
            value={prjName}
            onChange={(e) => setPrjName(e.target.value)}
            placeholder="Nombre del proyecto"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <select
            value={prjClientId}
            onChange={(e) => setPrjClientId(e.target.value)}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          >
            <option value="">Proyecto interno / SinergIA Tech</option>
            {data.clients.map((cli) => (
              <option key={cli.id} value={cli.id}>
                {cli.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={prjService}
            onChange={(e) => setPrjService(e.target.value)}
            placeholder="Línea de servicio"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <textarea
            rows={2}
            value={prjScope}
            onChange={(e) => setPrjScope(e.target.value)}
            placeholder="Resumen de alcance y entregables"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <Button type="submit" size="sm">
            <Plus className="h-3.5 w-3.5" />
            <span>Crear proyecto</span>
          </Button>
        </form>

        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Proyectos activos ({data.projects.length})
          </h2>
          {data.projects.length === 0 ? (
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Aún no hay proyectos creados.
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {data.projects.map((prj) => (
                <div
                  key={prj.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">{prj.name}</p>
                    <p className="text-[var(--text-muted)]">
                      {prj.clientName} · {prj.serviceType}
                    </p>
                  </div>
                  <select
                    aria-label={`Estado de ${prj.name}`}
                    value={prj.status}
                    onChange={(e) =>
                      void mutate('PATCH', {
                        resource: 'project_status',
                        id: prj.id,
                        status: e.target.value,
                      })
                    }
                    className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs"
                  >
                    {PROJECT_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tareas */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-4 w-4 text-[var(--accent-energy)]" />
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Tareas operativas ({data.tasks.length})
          </h2>
        </div>

        <form onSubmit={handleCreateTask} className="mt-4 flex flex-wrap gap-2">
          <select
            value={taskProjectId}
            onChange={(e) => setTaskProjectId(e.target.value)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          >
            {data.projects.length === 0 ? (
              <option value="">Crea un proyecto primero</option>
            ) : (
              data.projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))
            )}
          </select>
          <input
            type="text"
            required
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Nueva tarea técnica o entregable..."
            className="flex-1 min-w-[200px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <Button type="submit" size="sm" disabled={data.projects.length === 0}>
            Agregar tarea
          </Button>
        </form>

        {data.tasks.length > 0 && (
          <div className="mt-4 space-y-2">
            {data.tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-[var(--text-primary)]">{task.title}</span>
                <select
                  value={task.status}
                  onChange={(e) =>
                    void mutate('PATCH', {
                      resource: 'task_status',
                      id: task.id,
                      status: e.target.value,
                    })
                  }
                  className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-1 text-xs"
                >
                  {TASK_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
