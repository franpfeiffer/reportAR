"use client";

import { useId, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import type { WaterReport } from "@/lib/agua-labels";
import { moderateWater } from "./actions";

const confirmations: Record<string, string> = {
  remove_photo: "¿Eliminar la foto? No se puede deshacer.",
  delete: "¿Eliminar el aviso y su foto? No se puede deshacer. Para retirarlo del mapa alcanza con ocultarlo.",
};

export function WaterModeration({ report }: { report: WaterReport }) {
  const [pending, start] = useTransition();
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();
  const noteId = useId();
  const actions: [action: string, label: string][] = [
    report.hidden ? ["show", "Volver a mostrar"] : ["hide", "Ocultar"],
    ...(Object.keys(report.flags).length || (report.photoWithdrawn && report.photoUrl) ? [["dismiss_flags", "Descartar denuncias"] as [string, string]] : []),
    report.status === "RESUELTO" ? ["reopen", "Reabrir"] : ["resolve", "Marcar resuelto"],
    ...(report.photoUrl ? [["remove_photo", "Eliminar foto"] as [string, string]] : []),
    ["delete", "Eliminar"],
  ];
  const run = (action: string) => {
    if (confirmations[action] && !window.confirm(confirmations[action])) return;
    start(async () => {
      const result = await moderateWater(report.id, action, note.trim());
      setError(result.error);
      if (!result.error) setNote("");
    });
  };
  return (
    <div className="mt-3 border-t border-line pt-3">
      <label htmlFor={noteId} className="form-label">Motivo (queda en el registro; no se guarda al eliminar)</label>
      <input id={noteId} value={note} onChange={event => setNote(event.target.value)} maxLength={300} className="field-control" />
      <div className="mt-2 flex flex-wrap gap-2">
        {actions.map(([action, label]) => (
          <Button key={action} type="button" size="sm" variant="outline" className={confirmations[action] ? "text-danger hover:bg-danger-soft hover:text-danger" : ""} disabled={pending} onClick={() => run(action)}>{label}</Button>
        ))}
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}
