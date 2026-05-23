import { useEffect, useMemo, useState, useDeferredValue } from "react";
import { pancocoApi, type PanCoco } from "../api/pan-coco";
import { useDebouncedValue } from "../hooks/useDebouncedValue";

export default function PanCocoPage() {
  const [rows, setRows] = useState<PanCoco[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [q, setQ] = useState("");
  const debouncedQ = useDebouncedValue(q, 250);
  const deferredQ = useDeferredValue(debouncedQ);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setErr(null);
      try {
        const data = await pancocoApi.list();
        setRows(data);
      } catch (e) {
        setErr(String(e));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const term = deferredQ.trim().toLowerCase();
    if (!term) return rows;

    return rows.filter((p) =>
      `${p.nombre} ${p.precio} ${p.stock}`.toLowerCase().includes(term)
    );
  }, [rows, deferredQ]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">MiniPOS — Pan Coco</h1>
          <span className="text-sm text-slate-500">Backend: /pan-coco</span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 space-y-4">
        <div className="rounded-xl border bg-white p-4">
          <label className="block text-sm font-medium mb-2">Buscar</label>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nombre, precio o stock…"
            className="w-full rounded-lg border bg-white px-3 py-2"
          />
          <p className="mt-2 text-xs text-slate-500">
            Debounce + Deferred: reduce recálculos y mejora la fluidez.
          </p>
        </div>

        <div className="rounded-xl border bg-white">
          <div className="p-4 border-b">
            {loading && <p className="text-sm text-slate-600">Cargando…</p>}
            {err && <p className="text-sm text-red-600">Error: {err}</p>}
            {!loading && !err && (
              <p className="text-sm text-slate-600">{filtered.length} registro(s)</p>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="p-3">Nombre</th>
                  <th className="p-3">Precio</th>
                  <th className="p-3">Stock</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="p-3">{p.nombre}</td>
                    <td className="p-3">${p.precio}</td>
                    <td className="p-3">{p.stock}</td>
                  </tr>
                ))}

                {!loading && !err && filtered.length === 0 && (
                  <tr>
                    <td className="p-6 text-center text-slate-500" colSpan={3}>
                      No hay datos. Crea algunos con Postman (POST /pan-coco).
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}