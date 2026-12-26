import { getAgua, switchQuestions, type WaterSetting } from "@/lib/agua";
import { AguaNav } from "../agua-nav";
import { SettingForm } from "./setting-form";

export const instant = false;

export default async function AguaSettingsPage() {
  const { settings } = await getAgua<{ settings: WaterSetting[] }>("config");
  const ordered = settings.toSorted((a, b) => Number(b.key in switchQuestions) - Number(a.key in switchQuestions));
  return (
    <main className="admin-shell py-6">
      <h1 className="text-xl font-bold tracking-[-.02em]">Ajustes de Reportar Agua</h1>
      <p className="text-sm text-muted">Los cambios se aplican en segundos y quedan en el registro.</p>
      <AguaNav current="ajustes" />
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {ordered.map(setting => <SettingForm key={`${setting.key}-${setting.value}`} setting={setting} />)}
      </div>
    </main>
  );
}
