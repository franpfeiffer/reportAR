export const waterTypes = { CALLE_ANEGADA: "Calle anegada", DESAGUE_TAPADO: "Desagüe tapado", AGUA_EN_ASCENSO: "Agua en ascenso" } as const;
export const waterStatuses = { ACTIVO: "En el mapa", RESUELTO: "Resuelto", VENCIDO: "Vencido", REEMPLAZADO: "Reemplazado por otro aviso de la misma persona" } as const;
export const waterSeverities = { 1: "Leve", 2: "Moderada", 3: "Grave" } as const;
export const flagReasons: Record<string, string> = {
  SPAM: "Falso o spam", OFFENSIVE: "Ofensivo", PERSONAL_DATA: "Datos personales", INAPPROPRIATE_PHOTO: "Foto inapropiada", OTHER: "Otro motivo",
};
export const waterQueues = { flagged: "Denunciados", active: "En el mapa", hidden: "Ocultos", all: "Todos" } as const;
export const waterActions: Record<string, string> = {
  hide: "Ocultó el aviso", show: "Volvió a mostrar el aviso", resolve: "Marcó como resuelto", reopen: "Reabrió el aviso",
  dismiss_flags: "Descartó las denuncias", remove_photo: "Eliminó la foto", delete: "Eliminó el aviso", config: "Cambió un ajuste",
};
export const waterSettings: Record<string, { label: string; help: string }> = {
  reports_enabled: { label: "Reportar Agua activado", help: "1 lo muestra en las apps; 0 lo pausa. En pausa, los teléfonos guardan los avisos y los envían después." },
  ttl_hours_calle_anegada: { label: "Calle anegada: horas en el mapa", help: "Contadas desde que se vio el agua." },
  ttl_hours_desague_tapado: { label: "Desagüe tapado: horas en el mapa", help: "Contadas desde que se vio." },
  ttl_hours_agua_en_ascenso: { label: "Agua en ascenso: horas en el mapa", help: "Contadas desde que se vio." },
  reports_per_installation_h: { label: "Avisos por teléfono por hora", help: "Los reintentos de un mismo aviso no cuentan." },
  reports_per_ip_h: { label: "Avisos por conexión por hora", help: "Muchos teléfonos comparten una conexión: un valor bajo bloquea a vecinos reales." },
  resolve_votes: { label: "Vecinos para cerrar un aviso", help: "Teléfonos y conexiones distintos que dicen que ya no hay agua." },
  photo_flags_to_hide: { label: "Denuncias para retirar una foto", help: "El aviso sigue en el mapa." },
  duplicate_minutes: { label: "Repetidos: minutos", help: "Un mismo teléfono que repite el mismo aviso cerca reemplaza el anterior." },
  duplicate_meters: { label: "Repetidos: metros", help: "Distancia para considerar repetido un aviso del mismo teléfono." },
};

export type WaterReport = {
  id: string; type: keyof typeof waterTypes; severity: keyof typeof waterSeverities; description: string;
  latitude: number; longitude: number; observedAt: string; receivedAt: string; expiresAt: string;
  status: keyof typeof waterStatuses; provinceId: string; resolvedBy: "AUTOR" | "VECINOS" | "ADMIN" | null;
  hidden: boolean; photoWithdrawn: boolean; flags: Record<string, number>; votes: number; photoUrl: string | null;
};
export type WaterAuditEntry = { id: number; actor: string; action: string; reportId: string | null; details: Record<string, string | number>; createdAt: string };
export type WaterSetting = { key: string; value: number; default: number; min: number; max: number };
