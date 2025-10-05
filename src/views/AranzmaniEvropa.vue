<template>
  <div class="container my-5">
    <div class="row position-relative justify-content-center">
      
      <div class="col-lg-9 col-md-10">
        <h2 class="text-center mb-4">Aranžmani – Evropa</h2>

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
                alt="slika aranžmana"
              />
            </div>
            <div class="col-md-8">
              <div class="card-body">
                <h4 class="fw-semibold">{{ arr.name }}</h4>
                <p>{{ arr.description }}</p>

                <div class="row mb-3 text-center">
                  <div class="col-4">
                    <h6>Cena</h6>
                    <p class="fw-bold text-primary">{{ arr.price }} €</p>
                  </div>
                  <div class="col-4">
                    <h6>Datum</h6>
                    <p>{{ arr.date }}</p>
                  </div>
                  <div class="col-4">
                    <h6>Ocena</h6>
                    <p>⭐ {{ arr.rating }}/5</p>
                  </div>
                </div>

                <div class="text-center">
                <router-link
                  class="btn btn-outline-primary btn-sm w-50"
                  :to="{ name: 'AranzmanDetalji', params: { id: arr.id } }"
                >
                  Detalji
                </router-link>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-3 mt-4 mt-lg-0">
        <AranzmaniNav :category="'Evropa'" />
      </div>
    </div>
  </div>
</template>

<script>
import AranzmaniNav from "@/components/AranzmaniNav.vue";

export default {
  name: "AranzmaniEvropa",
  components: { AranzmaniNav },
  data() {
    return {
      arrangements: [
        {
          id: 1,
          name: "Pariz",
          price: 500,
          description: "3 noći, hotel sa 4*",
          image: require("@/assets/pariz.jpg"),
          rating: 4.5,
          date: "2025-10-05",
        },
        {
          id: 2,
          name: "Barselona",
          price: 450,
          description: "6 noći, hotel sa 4*",
          image: require("@/assets/barselona.jpg"),
          rating: 4.6,
          date: "2025-06-15",
        },
        {
          id: 3,
          name: "Berlin",
          price: 300,
          description: "3 noći, hotel sa 3*",
          image: require("@/assets/berlin.jpg"),
          rating: 4.2,
          date: "2025-06-20",
        },
      ],
    };
  },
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

/* Sidebar postavljen desno, ali ne pomera centar sadržaja */
.sidebar-desktop {
  position: absolute;
  top: 0;
  right: 15px;
  width: 250px; /* širina sidebar-a */
}
</style>
