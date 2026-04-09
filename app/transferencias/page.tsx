"use client";

import { useState } from "react";

interface Account {
  id: string;
  name: string;
  balance: number;
}

export default function Transferencias() {
  const [accounts, setAccounts] = useState<Account[]>([
    { id: "1", name: "Cuenta Ahorro", balance: 5000 },
    { id: "2", name: "Cuenta Corriente", balance: 3000 },
  ]);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");

  const handleTransfer = () => {
    const monto = Number(amount);

    if (!from || !to || !amount) {
      alert("Campos obligatorios");
      return;
    }

    if (from === to) {
      alert("No puedes transferir a la misma cuenta");
      return;
    }

    const fromAcc = accounts.find((a) => a.id === from);

    if (!fromAcc || fromAcc.balance < monto) {
      alert("Saldo insuficiente");
      return;
    }

    const updated = accounts.map((acc) => {
      if (acc.id === from)
        return { ...acc, balance: acc.balance - monto };
      if (acc.id === to)
        return { ...acc, balance: acc.balance + monto };
      return acc;
    });

    setAccounts(updated);
    alert("Transferencia exitosa");
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md">

        <h1 className="text-2xl font-bold mb-4">
          Transferencias
        </h1>

        <select
          className="border rounded p-2 w-full mb-3"
          onChange={(e) => setFrom(e.target.value)}
        >
          <option value="">Cuenta origen</option>
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name} (${a.balance})
            </option>
          ))}
        </select>

        <select
          className="border rounded p-2 w-full mb-3"
          onChange={(e) => setTo(e.target.value)}
        >
          <option value="">Cuenta destino</option>
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Monto"
          className="border rounded p-2 w-full mb-3"
          onChange={(e) => setAmount(e.target.value)}
        />

        <button
          onClick={handleTransfer}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full"
        >
          Transferir
        </button>

      </div>
    </main>
  );
}