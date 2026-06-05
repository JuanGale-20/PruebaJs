import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { homeController } from "@/controllers/home.controller";

export default function homeView() {
  const user = getSession();

  setTimeout(() => {
    homeController();
  });

  return `
    <div class="flex">

      ${Sidebar()}

      <main class="flex-1 p-6 bg-slate-100 min-h-screen">

        <div class="mb-6">

          <h1 class="text-2xl font-bold">
            Bienvenido ${user?.name}
          </h1>

          <p class="text-orange-900">
            Rol: ${user?.role}
          </p>

        </div>

        ${
          user?.role === "admin"
            ? `
              <section class="bg-white p-5 rounded-lg shadow mb-6">

                <h2 class="font-bold text-xl mb-2">
                  Panel Administrador
                </h2>

                <p class="mb-4">
                  Gestiona todas las reservas del sistema.
                </p>

                <form id="reservationForm" class="space-y-3">

                  <input
                    id="workspace"
                    type="text"
                    placeholder="Espacio de trabajo"
                    class="w-full border p-2 rounded"
                    required
                  />

                  <input
                    id="date"
                    type="date"
                    class="w-full border p-2 rounded"
                    required
                  />

                  <select
                    id="status"
                    class="w-full border p-2 rounded"
                  >
                    <option value="pending">Pendiente</option>
                    <option value="approved">Aprobada</option>
                    <option value="rejected">Rechazada</option>
                  </select>

                  <button
                    type="submit"
                    class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Crear Reserva
                  </button>

                </form>

              </section>
            `
            : `
              <section class="bg-white p-5 rounded-lg shadow mb-6">

                <h2 class="font-bold text-xl mb-2">
                  Panel Usuario
                </h2>

                <p>
                  Puedes visualizar únicamente tus reservas.
                </p>

                <button id="newReservation"
                  class="mt-3 bg-green-600 text-white px-4 py-2 rounded"
                >
                  Nueva Reserva
                </button>

              </section>
            `
        }

        <section class="bg-white p-5 rounded-lg shadow">

          <div class="flex justify-between items-center mb-4">

            <h2 class="font-bold text-xl">
              Reservas
            </h2>

            <span class="text-sm text-slate-500">
              ${
                user?.role === "admin"
                  ? "Mostrando todas las reservas"
                  : "Mostrando únicamente tus reservas"
              }
            </span>

          </div>

          <div
            id="reservationsContainer"
            class="grid gap-4 md:grid-cols-2"
          >
            <div class="w-full text-center py-8 col-span-2">
              <p class="text-emerald-800">
                Cargando reservas...
              </p>
            </div>
          </div>

        </section>

      </main>

    </div>
  `;
}
