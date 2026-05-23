import { useState } from "react";
import {
    useCreateDepartament,
    useDeleteDepartament,
    useDepartaments,
} from "../api/departaments.queries";

import type { Departament } from "../api/departaments";

export default function DepartamentPage() {
    const {
        data = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useDepartaments();

    const createMut = useCreateDepartament();
    const deleteMut = useDeleteDepartament();

    const [name, setName] = useState("");

    async function onCreate(e: React.FormEvent) {
        e.preventDefault();

        await createMut.mutateAsync({
            name,
        });

        setName("");
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <header className="border-b bg-white">
                <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
                    <h1 className="text-xl font-semibold">
                        Departaments
                    </h1>

                    <button
                        className="rounded-lg border px-3 py-2"
                        onClick={() => refetch()}
                    >
                        Reintentar/Refrescar
                    </button>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 py-6 space-y-4">

                <form
                    onSubmit={onCreate}
                    className="rounded-xl border bg-white p-4 space-y-3"
                >
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-600">
                            <b>Mutation (POST)</b>: crea departamento y refresca listado.
                        </p>

                        <button
                            type="submit"
                            className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
                            disabled={createMut.isPending}
                        >
                            {createMut.isPending ? "Creando…" : "Crear"}
                        </button>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Nombre
                        </label>

                        <input
                            className="w-full rounded-lg border px-3 py-2"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    {createMut.isError && (
                        <p className="text-sm text-red-600">
                            Error creando: {String(createMut.error)}
                        </p>
                    )}
                </form>

                <div className="rounded-xl border bg-white">
                    <div className="p-4 border-b">

                        {isLoading && (
                            <p className="text-sm text-slate-600">
                                Cargando…
                            </p>
                        )}

                        {isError && (
                            <p className="text-sm text-red-600">
                                Error: {String(error)}
                            </p>
                        )}

                        {!isLoading && !isError && (
                            <p className="text-sm text-slate-600">
                                {data.length} registro(s)
                            </p>
                        )}
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 text-left">
                                <tr>
                                    <th className="p-3">Nombre</th>
                                    <th className="p-3 w-48">Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {(data as Departament[]).map((c) => (
                                    <tr key={c.id} className="border-t">

                                        <td className="p-3">
                                            {c.name}
                                        </td>

                                        <td className="p-3">
                                            <div className="flex gap-2">

                                                <button
                                                    className="rounded-md bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
                                                    onClick={() => {
                                                        console.log("Editar", c.id);
                                                    }}
                                                >
                                                    Editar
                                                </button>

                                                <button
                                                    className="rounded-md bg-red-600 px-3 py-1 text-white hover:bg-red-700 disabled:opacity-50"
                                                    disabled={deleteMut.isPending}
                                                    onClick={() => {
                                                        if (
                                                            !confirm(
                                                                "¿Seguro que deseas borrar este departamento?"
                                                            )
                                                        ) return;

                                                        deleteMut.mutate(c.id);
                                                    }}
                                                >
                                                    Borrar
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {!isLoading &&
                                    !isError &&
                                    data.length === 0 && (
                                        <tr>
                                            <td
                                                className="p-6 text-center text-slate-500"
                                                colSpan={2}
                                            >
                                                No hay registros.
                                            </td>
                                        </tr>
                                    )}
                            </tbody>
                        </table>
                    </div>

                    {deleteMut.isError && (
                        <div className="p-4">
                            <p className="text-sm text-red-600">
                                Error borrando: {String(deleteMut.error)}
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}