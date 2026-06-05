export default function ReservationCard(reservation) {
  const {
    id,
    workspace,
    date,
    startHour,
    endHour,
    reason,
    status,
    userId,
  } = reservation;

  return `
    <article class="rounded border border-slate-200 p-4 bg-white shadow-sm">
      <h3 class="font-bold text-lg mb-2">
        ${workspace}
      </h3>

      <div class="space-y-2 text-sm text-slate-700">
        <p>
          Fecha: ${date}
        </p>

        <p>
          Horario: ${startHour} - ${endHour}
        </p>

        <p>
          Motivo: ${reason}
        </p>

        <p>
          Estado: <span class="font-semibold">${status}</span>
        </p>

        <p class="text-xs text-slate-500">
          ID usuario: ${userId}
        </p>
      </div>

      <div class="mt-4 flex gap-2">
        <button
          type="button"
          class="edit-reservation bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
          data-id="${id}"
        >
          Editar
        </button>

        <button
          type="button"
          class="delete-reservation bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
          data-id="${id}"
        >
          Borrar
        </button>
      </div>
    </article>
  `;
}
