"use client";

interface Account {
  id: string;
  name: string;
  number: string;
  balance: number;
}

const accounts: Account[] = [
  {
    id: "1",
    name: "Cuenta Ahorro",
    number: "123456789",
    balance: 5000,
  },
  {
    id: "2",
    name: "Cuenta Corriente",
    number: "987654321",
    balance: 3000,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Cuentas del cliente
        </h1>

        <div className="grid gap-4 md:grid-cols-2">
          {accounts.map((account) => (
            <div
              key={account.id}
              className="rounded-2xl bg-white p-6 shadow-md hover:shadow-xl transition"
            >
              <h2 className="text-lg font-semibold text-gray-800">
                {account.name}
              </h2>

              <p className="text-sm text-gray-500">
                {account.number}
              </p>

              <p className="mt-3 text-2xl font-bold text-blue-600">
                ${account.balance.toFixed(2)}
              </p>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}