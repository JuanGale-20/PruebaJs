import ReservationCard from "@components/ReservationCard";
import {
  getReservations,
  createReservation,
  updateReservation,
  deleteReservation,
} from "@services/reservation.service";
import { getSession } from "@/utils";

export const homeController = async () => {
  const container = document.querySelector("#reservationsContainer");
  const user = getSession();

  // Mostrar reservas
  const reservations = await getReservations();

  const filteredReservations =
    user.role === "admin"
      ? reservations
      : reservations.filter(
          (reservation) =>
            String(reservation.userId) === String(user.id)
        );

  container.innerHTML = filteredReservations?.length
    ? filteredReservations
        .map((reservation) => ReservationCard(reservation))
        .join("")
    : `
      <div class="w-full text-center py-8 col-span-2">
        <p class="text-slate-500">
          No hay reservas disponibles
        </p>
      </div>
    `;

  if (filteredReservations?.length) {
    const editButtons = document.querySelectorAll(".edit-reservation");
    const deleteButtons = document.querySelectorAll(".delete-reservation");

    editButtons.forEach((button) => {
      button.onclick = async () => {
        const id = button.dataset.id;
        const reservation = filteredReservations.find(
          (item) => String(item.id) === String(id)
        );
        if (!reservation) return;

        const workspace = prompt(
          "Espacio de trabajo:",
          reservation.workspace
        );
        if (!workspace || !workspace.trim()) return;

        const date = prompt(
          "Fecha (YYYY-MM-DD):",
          reservation.date
        );
        if (!date || !date.trim()) return;

        const startHour = prompt(
          "Hora inicio (ej. 09:00):",
          reservation.startHour
        );
        if (!startHour || !startHour.trim()) return;

        const endHour = prompt(
          "Hora fin (ej. 10:00):",
          reservation.endHour
        );
        if (!endHour || !endHour.trim()) return;

        const reason = prompt(
          "Motivo de la reserva:",
          reservation.reason
        );
        if (!reason || !reason.trim()) return;

        const status =
          user.role === "admin"
            ? prompt(
                "Estado (pending/approved/rejected):",
                reservation.status
              )
            : reservation.status;

        const updatedReservation = {
          workspace: workspace.trim(),
          date: date.trim(),
          startHour: startHour.trim(),
          endHour: endHour.trim(),
          reason: reason.trim(),
          status: status?.trim() || reservation.status,
        };

        try {
          await updateReservation(id, updatedReservation);
          alert("Reserva actualizada correctamente");
          await homeController();
        } catch (error) {
          console.error(error);
          alert("Error al actualizar la reserva");
        }
      };
    });

    deleteButtons.forEach((button) => {
      button.onclick = async () => {
        if (!confirm("¿Seguro que deseas borrar esta reserva?")) return;

        try {
          await deleteReservation(button.dataset.id);
          alert("Reserva eliminada correctamente");
          await homeController();
        } catch (error) {
          console.error(error);
          alert("Error al borrar la reserva");
        }
      };
    });
  }

  // Formulario para crear reservas (solo admin)
  if (user?.role === "admin") {
    const form = document.querySelector("#reservationForm");

    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();

        const reservation = {
          workspace: document.querySelector("#workspace").value,
          date: document.querySelector("#date").value,
          status: document.querySelector("#status").value,
          userId: user.id,
          startHour: "09:00",
          endHour: "10:00",
          reason: "Reserva de administrador",
        };

        try {
          await createReservation(reservation);
          alert("Reserva creada correctamente");
          await homeController();
        } catch (error) {
          console.error(error);
          alert("Error al crear la reserva");
        }
      };
    }
  } else {
    const button = document.querySelector("#newReservation");

    if (button) {
      button.onclick = async () => {
        const workspace = prompt(
          "Ingresa el nombre del espacio de trabajo:"
        );
        if (!workspace || !workspace.trim()) return;

        const date = prompt(
          "Ingresa la fecha (YYYY-MM-DD):",
          new Date().toISOString().split("T")[0]
        );
        if (!date || !date.trim()) return;

        const startHour = prompt("Hora inicio (ej. 09:00):", "09:00");
        const endHour = prompt("Hora fin (ej. 10:00):", "10:00");
        const reason = prompt("Motivo de la reserva:", "Reunión");

        const reservation = {
          workspace: workspace.trim(),
          date: date.trim(),
          startHour: startHour?.trim() || "09:00",
          endHour: endHour?.trim() || "10:00",
          reason: reason?.trim() || "Reunión",
          status: "pending",
          userId: user.id,
        };

        try {
          await createReservation(reservation);
          alert("Reserva creada correctamente");
          await homeController();
        } catch (error) {
          console.error(error);
          alert("Error al crear la reserva");
        }
      };
    }
  }
};
