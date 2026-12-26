"use client";

import { useId, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import type { WaterAlert } from "@/lib/agua-labels";
import { updateWaterAlert } from "../actions";

export function AlertActions({ alert }: { alert: WaterAlert }) {
  const [pending, start] = useTransition();
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();
  const noteId = useId();
  const actions: [action: string, label: string][] = [
    ...(alert.closedAt ? [] : [alert.paused ? ["resume", "Reanudar"] : ["pause", "Pausar"], ["cancel", "Cancelar alerta"]] as [string, string][]),
    ...(alert.verdict === "CORRECTA" ? [] : [["mark_correct", "Era correcta"]] as [string, string][]),
    ...(alert.verdict === "FALSA" ? [] : [["mark_false", "Falsa alarma"]] as [string, string][]),
    ...(alert.verdict ? [["clear_verdict", "Borrar evaluación"]] as [string, string][] : []),
  ];
  const run = (action: string) => {
    if (action === "cancel" && !window.confirm("¿Cancelar la alerta? No se puede reabrir. Solo avisos nuevos, o un mensaje nuevo del SMN, pueden volver a generarla.")) return;
    start(async () => {
      const result = await updateWaterAlert(alert.id, action, note.trim());
      setError(result.error);
      if (!result.error) setNote("");
    });
  };
  return (
    <div className="mt-3 border-t border-line pt-3">
      <label htmlFor={noteId} className="form-label">Motivo (obligatorio para pausar o cancelar)</label>
      <input id={noteId} value={note} onChange={event => setNote(event.target.value)} maxLength={300} className="field-control" />
      <div className="mt-2 flex flex-wrap gap-2">
        {actions.map(([action, label]) => (
          <Button key={action} type="button" size="sm" variant="outline" className={action === "cancel" ? "text-danger hover:bg-danger-soft hover:text-danger" : ""} disabled={pending} onClick={() => run(action)}>{label}</Button>
        ))}
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}
