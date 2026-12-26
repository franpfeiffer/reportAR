"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { waterSettings, type WaterSetting } from "@/lib/agua-labels";
import { saveWaterSetting, type AguaResult } from "../actions";

export function SettingForm({ setting }: { setting: WaterSetting }) {
  const text = waterSettings[setting.key] ?? { label: setting.key, help: "" };
  const [result, save, pending] = useActionState(async (previous: AguaResult, form: FormData) => {
    const value = Number(form.get("value"));
    if (setting.key === "reports_enabled" && !window.confirm(value === 1 ? "¿Activar Reportar Agua para todas las personas?" : "¿Pausar Reportar Agua para todas las personas?")) return previous;
    return saveWaterSetting(setting.key, value);
  }, {});
  return (
    <form action={save} className="surface p-4">
      <label htmlFor={setting.key} className="font-semibold">{text.label}</label>
      <div className="mt-2 flex gap-2">
        <input id={setting.key} name="value" type="number" required step={1} min={setting.min} max={setting.max} defaultValue={setting.value} aria-describedby={`${setting.key}-help`} className="field-control !w-32" />
        <Button type="submit" variant="outline" disabled={pending}>{pending ? "Guardando…" : "Guardar"}</Button>
      </div>
      <p id={`${setting.key}-help`} className="form-help">{text.help} Entre {setting.min} y {setting.max}; al inicio, {setting.default}.</p>
      {result.error && <p role="alert" className="mt-2 text-sm text-danger">{result.error}</p>}
    </form>
  );
}
