import Link from "next/link";
import { SORTS, type Filters } from "@/lib/listing";
import AutoSubmit from "./auto-submit";

type Opt = { value: string; label: string };

function Group({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-2 border-t border-border pt-4">
      <legend className="pb-2 text-sm font-semibold">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Check({ name, value, label, checked }: { name: string; value: string; label: string; checked: boolean }) {
  return (
    <label className="flex min-h-8 cursor-pointer items-center gap-2.5 text-sm">
      <input type="checkbox" name={name} value={value} defaultChecked={checked} className="size-4 accent-primary" />
      {label}
    </label>
  );
}

export default function FiltersForm({ action, filters: f, brands, forms, resetHref }: { action: string; filters: Filters; brands: Opt[]; forms: string[]; resetHref: string }) {
  return (
    <form action={action} method="get" className="flex flex-col gap-4 p-4 pt-1 lg:sticky lg:top-44 lg:p-0">
      <AutoSubmit />
      <label className="field">
        Сортування
        <select name="sort" defaultValue={f.sort} className="input">
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </label>

      <Group legend="Ціна, ₴">
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="f-min">Ціна від</label>
          <input id="f-min" name="min" type="number" inputMode="numeric" min={0} placeholder="від" defaultValue={f.min} className="input" />
          <span aria-hidden="true">–</span>
          <label className="sr-only" htmlFor="f-max">Ціна до</label>
          <input id="f-max" name="max" type="number" inputMode="numeric" min={0} placeholder="до" defaultValue={f.max} className="input" />
        </div>
      </Group>

      <Group legend="Наявність і ціни">
        <Check name="stock" value="1" label="Тільки в наявності" checked={f.stock} />
        <Check name="sale" value="1" label="Акційні товари" checked={f.sale} />
      </Group>

      {brands.length > 0 && (
        <Group legend="Бренд">
          {brands.map((b) => (
            <Check key={b.value} name="brand" value={b.value} label={b.label} checked={f.brand.includes(b.value)} />
          ))}
        </Group>
      )}

      {forms.length > 1 && (
        <Group legend="Форма випуску">
          {forms.map((x) => (
            <Check key={x} name="form" value={x} label={x} checked={f.form.includes(x)} />
          ))}
        </Group>
      )}

      <div className="flex gap-2 border-t border-border pt-4">
        <button type="submit" className="btn-primary flex-1">Застосувати</button>
        <Link href={resetHref} className="btn-outline">Скинути</Link>
      </div>
    </form>
  );
}
