export const waterTypes = { CALLE_ANEGADA: "Calle anegada", DESAGUE_TAPADO: "Desagüe tapado", AGUA_EN_ASCENSO: "Agua en ascenso" } as const;
export const waterStatuses = { ACTIVO: "En el mapa", RESUELTO: "Resuelto", VENCIDO: "Vencido", REEMPLAZADO: "Reemplazado por otro aviso de la misma persona" } as const;
export const waterSeverities = { 1: "Leve", 2: "Moderada", 3: "Grave" } as const;
export const flagReasons: Record<string, string> = {
  SPAM: "Falso o spam", OFFENSIVE: "Ofensivo", PERSONAL_DATA: "Datos personales", INAPPROPRIATE_PHOTO: "Foto inapropiada", OTHER: "Otro motivo",
};
export const waterQueues = { flagged: "Denunciados", active: "En el mapa", hidden: "Ocultos", all: "Todos" } as const;
export const waterActions: Record<string, string> = {
  hide: "Ocultó el aviso", show: "Volvió a mostrar el aviso", resolve: "Marcó como resuelto", reopen: "Reabrió el aviso",
  dismiss_flags: "Descartó las denuncias", remove_photo: "Eliminó la foto", delete: "Eliminó el aviso", config: "Cambió un ajuste", import: "Pidió una importación",
  alert_pause: "Pausó una alerta", alert_resume: "Reanudó una alerta", alert_cancel: "Canceló una alerta",
  alert_mark_correct: "Marcó una alerta como correcta", alert_mark_false: "Marcó una alerta como falsa alarma", alert_clear_verdict: "Borró la evaluación de una alerta",
  well_hide: "Ocultó un análisis de pozo", well_show: "Volvió a mostrar un análisis de pozo", well_delete: "Eliminó un análisis de pozo",
};
export const waterSettings: Record<string, { label: string; help: string }> = {
  reports_enabled: { label: "Reportar Agua activado", help: "1 lo muestra en las apps; 0 lo pausa. En pausa, los teléfonos guardan los avisos y los envían después." },
  imports_enabled: { label: "Importar datos oficiales", help: "1 descarga datos del SMN y del IGN; 0 no descarga nada. Encendelo primero y revisá la sección Fuentes antes de mostrarlos." },
  official_enabled: { label: "Mostrar alertas del SMN en las apps", help: "1 las muestra; 0 las oculta." },
  history_enabled: { label: "Mostrar inundaciones pasadas en las apps", help: "1 las muestra; 0 las oculta." },
  smn_interval_minutes: { label: "SMN: minutos entre descargas", help: "Tiene que ser bastante menor que el límite de antigüedad." },
  smn_stale_minutes: { label: "SMN: minutos hasta avisar que el dato es viejo", help: "Pasado ese tiempo, las apps dicen que las alertas pueden haber cambiado." },
  ttl_hours_calle_anegada: { label: "Calle anegada: horas en el mapa", help: "Contadas desde que se vio el agua." },
  ttl_hours_desague_tapado: { label: "Desagüe tapado: horas en el mapa", help: "Contadas desde que se vio." },
  ttl_hours_agua_en_ascenso: { label: "Agua en ascenso: horas en el mapa", help: "Contadas desde que se vio." },
  reports_per_installation_h: { label: "Avisos por teléfono por hora", help: "Los reintentos de un mismo aviso no cuentan." },
  reports_per_ip_h: { label: "Avisos por conexión por hora", help: "Muchos teléfonos comparten una conexión: un valor bajo bloquea a vecinos reales." },
  resolve_votes: { label: "Vecinos para cerrar un aviso", help: "Teléfonos y conexiones distintos que dicen que ya no hay agua." },
  photo_flags_to_hide: { label: "Denuncias para retirar una foto", help: "El aviso sigue en el mapa." },
  duplicate_minutes: { label: "Repetidos: minutos", help: "Un mismo teléfono que repite el mismo aviso cerca reemplaza el anterior." },
  duplicate_meters: { label: "Repetidos: metros", help: "Distancia para considerar repetido un aviso del mismo teléfono." },
  community_alerts: { label: "Avisos de vecinos: modo", help: "0 apagado; 1 en sombra: se registran acá y nadie los recibe; 2 visibles en las apps (todavía bloqueado: falta contar cuentas verificadas en lugar de teléfonos)." },
  official_alerts: { label: "Alertas oficiales: registrar envíos", help: "1 registra en sombra a quién se le avisaría; 0 apagado. No cambia lo que muestran las apps." },
  places_enabled: { label: "Lugares para seguir en las apps", help: "1 permite elegir lugares. Las apps aclaran que todavía no llegan notificaciones." },
  community_min_reports: { label: "Aviso de vecinos: avisos necesarios", help: "Calles anegadas y agua en ascenso. Los desagües tapados no cuentan." },
  community_min_phones: { label: "Aviso de vecinos: teléfonos distintos", help: "Si esta cantidad de teléfonos marca Grave, la alerta sube de nivel." },
  community_minutes: { label: "Aviso de vecinos: minutos", help: "Antigüedad máxima de los avisos que cuentan." },
  community_meters: { label: "Aviso de vecinos: metros", help: "Distancia máxima entre los avisos." },
  community_alert_minutes: { label: "Aviso de vecinos: duración en minutos", help: "Desde el último aviso. Si no llegan más, vence." },
  alert_cooldown_minutes: { label: "Minutos entre notificaciones por lugar", help: "Dentro de ese tiempo, otra alerta del mismo tipo espera, salvo que sea más grave." },
  pilot_area: { label: "Zona de la prueba piloto", help: "0 recibe avisos de todo el país. Con el código de una provincia (Santa Fe: 82) o de un municipio (ciudad de Santa Fe: 820147), recibe solo los de ahí. El mapa y las alertas no cambian." },
  wells_enabled: { label: "Agua de pozo en las apps", help: "1 muestra la sección para cargar análisis de laboratorio y el mapa por zonas; 0 la oculta. Borrar lo compartido funciona siempre." },
  wells_min_phones: { label: "Agua de pozo: teléfonos por zona", help: "Una zona de unos 10 km muestra una sustancia recién con esta cantidad de teléfonos, para no señalar un pozo." },
};

// What to ask before turning each switch off (0) or on (1).
export const switchQuestions: Record<string, [string, string]> = {
  reports_enabled: ["¿Pausar Reportar Agua para todas las personas?", "¿Activar Reportar Agua para todas las personas?"],
  imports_enabled: ["¿Dejar de descargar datos oficiales? Las apps van a mostrar las alertas como desactualizadas.", "¿Empezar a descargar datos oficiales?"],
  official_enabled: ["¿Ocultar las alertas del SMN a todas las personas?", "¿Mostrar las alertas del SMN a todas las personas?"],
  history_enabled: ["¿Ocultar las inundaciones pasadas a todas las personas?", "¿Mostrar las inundaciones pasadas a todas las personas?"],
  community_alerts: ["¿Dejar de registrar avisos de vecinos?", "¿Registrar avisos de vecinos en sombra? Nadie los va a recibir."],
  official_alerts: ["¿Dejar de registrar los envíos de alertas oficiales?", "¿Registrar en sombra los envíos de alertas oficiales? Nadie los va a recibir."],
  places_enabled: ["¿Quitar los lugares para seguir de las apps?", "¿Mostrar los lugares para seguir a todas las personas?"],
  wells_enabled: ["¿Ocultar la sección de agua de pozo a todas las personas?", "¿Mostrar la sección de agua de pozo a todas las personas?"],
};
export const waterSources: Record<string, { name: string; items: string }> = {
  SMN: { name: "Servicio Meteorológico Nacional: alertas por lluvia y tormenta", items: "alertas en la lista" },
  IGN: { name: "Instituto Geográfico Nacional: inundaciones registradas, 1970 a 2015", items: "departamentos" },
};
export const sourceStatuses = { OK: "Al día", STALE: "Desactualizada", NEVER: "Sin datos todavía" } as const;

export const alertOrigins = { COMUNIDAD: "Aviso de vecinos", OFICIAL: "Alerta oficial · SMN" } as const;
export const alertStates = { ACTIVA: "Activa", SIN_CONFIRMAR: "Sin confirmar", VENCIDA: "Vencida", RETIRADA: "Retirada", CANCELADA: "Cancelada" } as const;
export const alertEvents: Record<string, string> = {
  CREADA: "Empezó", ESCALADA: "Subió de nivel", BAJA: "Bajó de nivel", SIN_CONFIRMAR: "Quedó sin confirmar", CONFIRMADA: "Se volvió a confirmar",
  VENCIDA: "Venció", RETIRADA: "Se retiró", CANCELADA: "Se canceló", PAUSADA: "Se pausó", REANUDADA: "Se reanudó",
};
export const alertViews = { open: "Abiertas", review: "Para revisar", all: "Todas" } as const;

export const wellStatuses: Record<string, string> = {
  SUPERA: "Supera el límite", SUPERA_GENERAL: "Supera el límite general", DEPENDE_ZONA: "Depende de la zona", NO_COMPARABLE: "No se puede comparar", NO_SUPERA: "No supera",
};
export type WellSample = {
  id: string; latitude: number; longitude: number; province: string; sampledOn: string; laboratory: string; createdAt: string; hidden: boolean;
  results: { substance: string; value: number; unit: string; lessThan: boolean; status: string }[];
};
export type WellList = { samples: WellSample[] | null; page: number; hasNextPage: boolean; names: Record<string, string> };

export type WaterAlert = {
  id: string; origin: keyof typeof alertOrigins; level: number; state: keyof typeof alertStates; paused: boolean; title: string; reason: string;
  provinces: string[]; latitude: number | null; longitude: number | null; radiusMeters: number | null; reports: number; phones: number;
  startedAt: string; updatedAt: string; expiresAt: string; closedAt: string | null; notified: number; waiting: number;
  verdict: "CORRECTA" | "FALSA" | null; verdictNote: string; url: string | null;
  events: { kind: string; level: number; detail: string; at: string }[];
  evidence: { id: string; type: keyof typeof waterTypes; severity: keyof typeof waterSeverities; description: string; observedAt: string; hidden: boolean; resolved: boolean }[];
};
export type WaterAlertLog = {
  alerts: WaterAlert[] | null; page: number; hasNextPage: boolean; places: number; communityMode: number; officialMode: number;
  lastWeek: { origin: keyof typeof alertOrigins; alerts: number; notified: number; correct: number; false: number }[];
  evaluatedAt: string | null; failedAt: string | null; error: string | null;
};

export type WaterSource = {
  id: string; status: keyof typeof sourceStatuses; nextAttemptAt: string; lastAttemptAt: string | null; lastSuccessAt: string | null;
  dataAt: string | null; failures: number; lastError: string | null; items: number; rejected: number;
  runs: { at: string; seconds: number; ok: boolean; items: number; rejected: number; error: string | null }[];
};
export type DoubtfulAlert = { id: string; headline: string; areaText: string; sentAt: string; expiresAt: string; url: string };

export type WaterReport = {
  id: string; type: keyof typeof waterTypes; severity: keyof typeof waterSeverities; description: string;
  latitude: number; longitude: number; observedAt: string; receivedAt: string; expiresAt: string;
  status: keyof typeof waterStatuses; provinceId: string; resolvedBy: "AUTOR" | "VECINOS" | "ADMIN" | null;
  hidden: boolean; photoWithdrawn: boolean; flags: Record<string, number>; votes: number; photoUrl: string | null;
};
export type WaterAuditEntry = { id: number; actor: string; action: string; reportId: string | null; details: Record<string, string | number>; createdAt: string };
export type WaterSetting = { key: string; value: number; default: number; min: number; max: number };
