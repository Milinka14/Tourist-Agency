<template>
  <div class="container my-4">
    <div class="row">
      <!-- Levi deo: Last Minute + Top aranžmani -->
      <div class="col-lg-8">
        <!-- Last Minute ponude -->
        <section class="mb-4">
          <h2 class="mb-2 text-danger">Last Minute ponude</h2>
          <div class="row g-2">
            <div class="col-md-4" v-for="arr in lastMinuteArrangements" :key="arr.id">
              <div class="card h-100 shadow-sm border-0">
                <img :src="arr.image" class="card-img-top object-fit-cover" style="height: 150px;" />
                <div class="card-body text-center py-2">
                  <h6 class="card-title mb-1">{{ arr.name }}</h6>
                  <p class="mb-1 small">
                    <del class="text-muted me-1">{{ arr.oldPrice }} €</del>
                    <span class="fw-bold text-danger">{{ arr.price }} €</span>
                  </p>
                  <router-link :to="`/aranzmani/${arr.id}`" class="btn btn-primary btn-sm mt-1">
                    Pogledaj
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Top 3 aranžmana -->
        <section>
          <h2 class="mb-2">Najbolji aranžmani</h2>
          <div class="row g-2">
            <div class="col-md-4" v-for="arr in topArrangements" :key="arr.id">
              <div class="card h-100 shadow-sm border-0">
                <img :src="arr.image" class="card-img-top object-fit-cover" style="height: 150px;" />
                <div class="card-body text-center py-2">
                  <h6 class="card-title mb-1">{{ arr.name }}</h6>
                  <p class="card-text mb-1 small">{{ arr.description }}</p>
                  <p class="mb-1 small"><strong>Cena:</strong> {{ arr.price }} €</p>
                  <p class="mb-1 small"><strong>Ocena:</strong> ⭐ {{ arr.rating }}/5</p>
                  <router-link :to="`/aranzmani/${arr.id}`" class="btn btn-primary btn-sm mt-1">
                    Pogledaj
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div class="col-lg-4">
        <section class="mb-4">
          <h2 class="mb-2">Aktuelnosti</h2>
          <div class="list-group shadow-sm">
            <div class="list-group-item mb-1 p-2 small">
              <small class="text-muted">15.05.2025</small>
              <p class="mb-0">Novi letnji aranžman za Hurgadu po specijalnoj ceni!</p>
            </div>
            <div class="list-group-item mb-1 p-2 small">
              <small class="text-muted">01.06.2025</small>
              <p class="mb-0">Zaposleni Ivan je novi vodič za ture u Parizu.</p>
            </div>
            <div class="list-group-item mb-1 p-2 small">
              <small class="text-muted">20.06.2025</small>
              <p class="mb-0">Rano rezervišite zimski odmor na Jahorini – popust do 10%!</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PocetnaStranica",
  data() {
    return {
      allArrangements: [
        { id: 1, name: "Pariz", price: 500, category: "evropa", description: "Romantični Pariz...", image: require("@/assets/pariz.jpg"), rating: 4.5 },
        { id: 2, name: "Barselona", price: 450, category: "evropa", description: "Šarena i vesela...", image: require("@/assets/barselona.jpg"), rating: 4.6 },
        { id: 3, name: "Berlin", price: 300, category: "evropa", description: "Savremeni Berlin...", image: require("@/assets/berlin.jpg"), rating: 4.2 },
        { id: 4, name: "Atina", price: 400, category: "evropa", description: "Antička Atina...", image: require("@/assets/atina.jpg"), rating: 4.7 },
        { id: 5, name: "Hurgada", price: 320, oldPrice: 350, category: "leto2025", description: "Egipatsko letovanje...", image: require("@/assets/hurgada.jpg"), rating: 4.4 },
        { id: 6, name: "Rim", price: 380, category: "evropa", description: "Večni grad Rim...", image: require("@/assets/rim.jpg"), rating: 4.3 },
        { id: 7, name: "Alpi", price: 300, oldPrice: 350, category: "zima2025", description: "Ski aranžman u Alpima...", image: require("@/assets/alpi.jpg"), rating: 4.6 },
        { id: 8, name: "Himalaji", price: 320, oldPrice: 360, category: "zima2025", description: "Ski aranžman u Himalajima...", image: require("@/assets/himalaji.jpg"), rating: 4.4 },
        { id: 9, name: "Jahorina", price: 350, oldPrice: 400, category: "zima2025", description: "Ski aranžman na Jahorini...",image: require("@/assets/jahorina.jpg"), rating: 4.7 }
      ]
    };
  },
  computed: {
    
    topArrangements() {
      return [...this.allArrangements].sort((a, b) => b.rating - a.rating).slice(0, 3);
    },
    lastMinuteArrangements() {
      return this.allArrangements.filter(a => a.oldPrice).slice(0, 3);
    }
  }
};
</script>

<style scoped>
.btn {
  cursor: pointer;
}
.btn-primary:hover {
  background-color: #495057;
  border-color: #004b9a;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}
.object-fit-cover {
  object-fit: cover;
}
h2 {
  border-bottom: 1px solid #eee;
  padding-bottom: 13px;
}
.list-group-item {
  border-radius: 6px;
  background-color: #f9f9f9;
}
</style>
