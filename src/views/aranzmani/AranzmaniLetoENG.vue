<template>
  <div class="container my-5">
    <div class="row position-relative justify-content-center">

      <div class="col-lg-9 col-md-10">
        <h2 class="text-center mb-4">Arrangements – Summer 2025</h2>

        <div
          v-for="arr in arrangements"
          :key="arr.id"
          class="card mb-3 shadow-sm mx-auto border-0"
        >
          <div class="row g-0">
            <div class="col-md-4 d-flex">
              <img
                :src="arr.image"
                class="img-fluid rounded-start object-fit-cover flex-fill"
                alt="arrangement image"
              />
            </div>
            <div class="col-md-8">
              <div class="card-body">
                <h4 class="fw-semibold">{{ arr.name }}</h4>
                <p>{{ arr.description }}</p>

                <div class="row mb-3 text-center">
                  <div class="col-4">
                    <h6>Price</h6>
                    <p class="fw-bold text-primary">{{ arr.price }} €</p>
                  </div>
                  <div class="col-4">
                    <h6>Date</h6>
                    <p>{{ arr.date }}</p>
                  </div>
                  <div class="col-4">
                    <h6>Rating</h6>
                    <p>⭐ {{ arr.rating }}/5</p>
                  </div>
                </div>

                <div class="text-center">
                <router-link
                  class="btn btn-outline-primary btn-sm w-50"
                  :to="{ name: 'AranzmanDetaljiENG', params: { id: arr.id } }"
                >
                  Details
                </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-3 mt-4 mt-lg-0">
        <AranzmaniNav :category="'Summer 2025'" />
      </div>
    </div>
  </div>
</template>

<script>
import AranzmaniNav from "@/components/AranzmaniNavENG.vue";

export default {
  name: "AranzmaniLjeto",
  components: { AranzmaniNav },
  data() {
    return {
      arrangements: [
        { id: 4, name: "Athens", price: 400, description: "5 nights, 5* hotel", image: require("@/assets/atina.jpg"), rating: 4.7, date: "2025-07-01" },
        { id: 5, name: "Hurghada", price: 350, description: "4 nights, 4* hotel", image: require("@/assets/hurgada.jpg"), rating: 4.4, date: "2025-07-05" },
        { id: 6, name: "Rome", price: 380, description: "5 nights, 4* hotel", image: require("@/assets/rim.jpg"), rating: 4.3, date: "2025-07-10" }
      ]
    };
  }
};
</script>

<style scoped>
.object-fit-cover {
  object-fit: cover;
  height: 100%;
  width: 100%;
  padding: 9px;
}

.card {
  border: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);
}
</style>
