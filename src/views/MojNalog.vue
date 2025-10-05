<template>
  <div class="container my-4">
    <h2 class="mb-4 text-center">Moj nalog</h2>

    <div v-if="reservations.length === 0">
      <p class="text-center">Nemate rezervacija.</p>
    </div>

    <div v-else>
      <div class="list-group">
        <div
          class="list-group-item d-flex justify-content-between align-items-center flex-wrap"
          v-for="(res, index) in reservations"
          :key="index"
        >
          <div class="mb-2 mb-md-0">
            <h5>{{ res.name }}</h5>
            <p>{{ res.group }} - Cena: {{ res.price }}€ - Početak: {{ res.date }}</p>
          </div>
          <div>
            <button
              class="btn btn-danger btn-sm me-2 mb-1"
              :disabled="!canCancel(res.date)"
              :title="!canCancel(res.date) ? 'Rezervaciju možete otkazati minimum 5 dana pre početka aranžmana' : ''"
              @click="cancelReservation(index)"
            >
              Otkaži
            </button>
            <button
              class="btn btn-success btn-sm mb-1"
              :disabled="!canRate(res.date)"
              @click="rateReservation(res)"
            >
              Oceni
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "MojNalog",
  data() {
    return {
      reservations: JSON.parse(localStorage.getItem("reservations")) || []
    };
  },
  methods: {
    canCancel(date) {
      const today = new Date();
      const startDate = new Date(date);
      const diff = (startDate - today) / (1000 * 60 * 60 * 24); // razlika u danima
      return diff >= 5;
    },
    cancelReservation(index) {
        this.reservations.splice(index, 1);
        localStorage.setItem("reservations", JSON.stringify(this.reservations));
        //alert("Rezervacija je otkazana.");
      
    },
    canRate(date) {
      const today = new Date();
      const startDate = new Date(date);
      return today > startDate;
    },
    rateReservation(reservation) {
      const rating = prompt("Unesite ocenu za aranžman (1-5):");
      if (rating && rating >= 1 && rating <= 5) {
        reservation.rating = rating;
        
        localStorage.setItem("reservations", JSON.stringify(this.reservations));
        alert(`Hvala na oceni! Dali ste ocenu: ${rating}`);
      } else {
        alert("Neispravna ocena. Unesite broj od 1 do 5.");
      }
    }
  }
};
</script>

<style>
.list-group-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}
</style>
