"use client";

import { useState } from "react";

interface Transaction {
  id: string;
  from: string;
  to: string;
  amount: number;
  date: string;
}

export default function Historial() {
  const [transactions] = useState<Transaction[]>([
    {
      id: "1",
      from: "Cuenta Ahorro",
      to: "Cuenta Corriente",
      amount: 200,
      date: "2026-04-01",
    },
    {
      id: "2",
      from: "Cuenta Corriente",
      to: "Cuenta Ahorro",
      amount: 150,
      date: "2026-04-05",
    },
  ]);

  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const filtered = transactions.filter((t) => {
    const d = new Date(t.date).getTime();
    return (
      (!start || d >= new Date(start).getTime()) &&
      (!end || d <= new Date(end).getTime())
    );
  });

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Historial de Movimientos
        </h1>

        {/* Filtros */}
        <div className="bg-white p-4 rounded-xl shadow mb-6">
          <p className="text-sm text-gray-500 mb-2">
            Filtrar por fecha
          </p>
          <div className="flex gap-2">
            <input
              type="date"
              className="border rounded p-2 w-full"
              onChange={(e) => setStart(e.target.value)}
            />
            <input
              type="date"
              className="border rounded p-2 w-full"
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
        </div>

        {/* Lista */}
        <div className="space-y-3">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-gray-800">
                  {t.from} → {t.to}
                </p>
                <p className="text-sm text-gray-500">
                  {t.date}
                </p>
              </div>

              <p className="text-lg font-bold text-blue-600">
                ${t.amount}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}