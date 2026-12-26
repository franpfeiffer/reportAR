"use client";

import { useId, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { updateWell } from "../actions";

export function WellActions({ id, hidden }: { id: string; hidden: boolean }) {
  const [pending, start] = useTransition();
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();
  const noteId = useId();
  const run = (action: string) => {
    if (action === "delete" && !window.confirm("¿Eliminar este análisis? No se puede deshacer.")) return;
    start(async () => setError((await updateWell(id, action, note.trim())).error));
  };
  return (
    <div className="mt-3 border-t border-line pt-3">
      <label htmlFor={noteId} className="form-label">Motivo</label>
      <input id={noteId} value={note} onChange={event => setNote(event.target.value)} maxLength={300} className="field-control" />
      <div className="mt-2 flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="outline" disabled={pending} onClick={() => run(hidden ? "show" : "hide")}>{hidden ? "Volver a contar" : "Ocultar"}</Button>
        <Button type="button" size="sm" variant="outline" className="text-danger hover:bg-danger-soft hover:text-danger" disabled={pending} onClick={() => run("delete")}>Eliminar</Button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}
