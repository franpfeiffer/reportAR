"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { runWaterSource, type AguaResult } from "../actions";

export function RunButton({ id, name }: { id: string; name: string }) {
  const [result, run, pending] = useActionState<AguaResult>(() => runWaterSource(id), {});
  return (
    <form action={run} className="mt-3">
      <Button type="submit" variant="outline" disabled={pending} aria-label={`Importar ahora: ${name}`}>{pending ? "Pidiendo…" : "Importar ahora"}</Button>
      <p role="status" className="mt-1 text-sm text-muted">{result.ok && "Pedido. Actualizá la página en unos segundos para ver el resultado."}</p>
      {result.error && <p role="alert" className="mt-1 text-sm text-danger">{result.error}</p>}
    </form>
  );
}
