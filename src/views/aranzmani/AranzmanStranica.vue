<template>
  <div class="container my-5" v-if="arrangement">
    
    <div class="row">
      
      <!-- Glavni deo -->
      <div class="col-lg-9">
        <div class="d-flex align-items-center mb-4 position-relative">
  <router-link
    :to="backRoute"
    class="btn btn-outline-primary btn-sm position-absolute start-0 back-btn"
  >
    ← Nazad na {{ sectionName }}
  </router-link>

  <h2 class="text-center flex-grow-1">{{ arrangement.name }}</h2>
</div>

        <div class="card shadow-lg mx-auto border-0">
          <img :src="arrangement.image" class="card-img-top rounded-top" />

          <div class="card-body">
            <div class="row mb-4 text-center">
              <div class="col-md-3">
                <h5>Cena</h5>
                <p class="fw-bold text-primary">{{ arrangement.price }} €</p>
              </div>
              <div class="col-md-3">
                <h5>Datum</h5>
                <p>{{ arrangement.date }}</p>
              </div>
              <div class="col-md-3">
                <h5>Trajanje</h5>
                <p>{{ arrangement.duration }}</p>
              </div>
              <div class="col-md-3">
                <h5>Ocena</h5>
                <p>⭐ {{ arrangement.rating }}/5</p>
              </div>
            </div>

            <h4>Opis aranžmana</h4>
            <p>{{ arrangement.description }}</p>

            <h4 class="mt-4">Plan putovanja</h4>
            <ul class="list-group list-group-flush mb-4">
              <li v-for="(day, i) in arrangement.itinerary" :key="i" class="list-group-item">
                <strong>Dan {{ i+1 }}:</strong> {{ day }}
              </li>
            </ul>

            <h4>Smeštaj</h4>
            <p><strong>Hotel:</strong> {{ arrangement.hotel.name }} ({{ arrangement.hotel.stars }}★)</p>
            <p><strong>Lokacija:</strong> {{ arrangement.hotel.location }}</p>
            <p><strong>Usluga:</strong> {{ arrangement.hotel.service }}</p>

            <div class="row mt-4">
              <div class="col-md-6">
                <h5>Uključeno u cenu</h5>
                <ul>
                  <li v-for="(inc, i) in arrangement.included" :key="i">{{ inc }}</li>
                </ul>
              </div>
              <div class="col-md-6">
                <h5>Nije uključeno</h5>
                <ul>
                  <li v-for="(exc, i) in arrangement.excluded" :key="i">{{ exc }}</li>
                </ul>
              </div>
            </div>

            <div class="mt-4 d-flex justify-content-center" style="padding-bottom: 15px;">
              <button class="btn btn-success btn-lg" @click="reserve(arrangement)">
                Rezerviši aranžman
              </button>
            </div>

            <transition name="fade">
              <div v-if="message.text" :class="['alert', message.type, 'text-center']" role="alert">
                {{ message.text }}
              </div>
            </transition>
          </div>
        </div>
      </div>

      <div class="col-lg-3 mt-4 mt-lg-0">
        <AranzmaniNav
          :category="arrangement.category"
          :currentId="arrangement.id"
          :allArrangements="allArrangements"
        />
      </div>
    </div>
  </div>

  <div v-else class="text-center mt-5">
    <p>Aranžman nije pronađen.</p>
    <router-link to="/aranzmani" class="btn btn-secondary mt-3">Nazad</router-link>
  </div>
</template>

<script>
import AranzmaniNav from "@/components/AranzmaniNav.vue";

export default {
  name: "AranzmanDetalji",
  components: { AranzmaniNav },
  data() {
    return {
      message: { text: "", type: "" },
      allArrangements: [
                {
                    id: 1,
                    name: "Pariz",
                    price: 500,
                    duration: "5 noći / 6 dana",
                    category: "evropa",
                    description: "Doživite romantični Pariz! Posetite Ajfelovu kulu, Luvr i uživajte u šetnji Seinom.",
                    image: require("@/assets/pariz.jpg"),
                    rating: 4.5,
                    date: "2025-10-10",
                    itinerary: [
                    "Polazak avionom iz Beograda, transfer do hotela.",
                    "Obilazak Ajfelove kule i Trga Trocadero.",
                    "Poseta Luvru i muzeju Orse.",
                    "Slobodan dan za šoping na Jelisejskim poljima.",
                    "Izlet u Versaj.",
                    "Povratak avionom u Beograd."
                    ],
                    hotel: {
                    name: "Hotel Le Paris",
                    stars: 4,
                    location: "U centru Pariza, blizu metro stanice",
                    service: "Noćenje sa doručkom"
                    },
                    included: [
                    "Avionski prevoz",
                    "5 noćenja u hotelu sa doručkom",
                    "Transfer aerodrom – hotel – aerodrom",
                    "Pratilac grupe"
                    ],
                    excluded: [
                    "Individualni troškovi",
                    "Ulaznice za muzeje",
                    "Putno osiguranje"
                    ]
                },
                {
                    id: 2,
                    name: "Barselona",
                    price: 450,
                    duration: "6 noći / 7 dana",
                    category: "evropa",
                    description: "Šarena i vesela Barselona – Gaudijeva umetnost, šetnja Ramblom i uživanje na plažama.",
                    image: require("@/assets/barselona.jpg"),
                    rating: 4.6,
                    date: "2025-06-15",
                    itinerary: [
                    "Dolazak u Barselonu, smeštaj u hotel.",
                    "Obilazak Sagrade Familije i Parka Guell.",
                    "Šetnja Ramblom i poseta tržnici La Boqueria.",
                    "Izlet u Monserat.",
                    "Slobodan dan za kupanje i plažu.",
                    "Povratak avionom."
                    ],
                    hotel: {
                    name: "Hotel Barcelona Sun",
                    stars: 4,
                    location: "U blizini centra i plaže",
                    service: "Polupansion"
                    },
                    included: [
                    "Avionski prevoz",
                    "6 noćenja u hotelu sa doručkom",
                    "Panoramski obilazak Barselone",
                    "Pratilac grupe"
                    ],
                    excluded: [
                    "Ulaznice za muzeje",
                    "Putno osiguranje",
                    "Ručkovi i večere"
                    ]
                },
                {
                    id: 3,
                    name: "Berlin",
                    price: 300,
                    duration: "3 noći / 4 dana",
                    category: "evropa",
                    description: "Savremeni Berlin – Brandenburška kapija, Reichstag i noćni život u centru grada.",
                    image: require("@/assets/berlin.jpg"),
                    rating: 4.2,
                    date: "2025-06-20",
                    itinerary: [
                    "Dolazak u Berlin, smeštaj u hotel.",
                    "Obilazak Brandenburške kapije i Reichstaga.",
                    "Muzejski ostrvo i Checkpoint Charlie.",
                    "Slobodno vreme za šoping i povratak avionom."
                    ],
                    hotel: {
                    name: "Hotel Central Berlin",
                    stars: 3,
                    location: "Blizu Alexanderplatz-a",
                    service: "Noćenje sa doručkom"
                    },
                    included: [
                    "Avionski prevoz",
                    "3 noćenja u hotelu sa doručkom",
                    "Panoramski obilazak grada"
                    ],
                    excluded: [
                    "Ulaznice za muzeje",
                    "Individualni troškovi",
                    "Putno osiguranje"
                    ]
                },
                {
                    id: 4,
                    name: "Atina",
                    price: 400,
                    duration: "5 noći / 6 dana",
                    category: "leto2025",
                    description: "Antička Atina – poseta Akropolju, Plaki i uživanje u grčkoj kuhinji.",
                    image: require("@/assets/atina.jpg"),
                    rating: 4.7,
                    date: "2025-07-01",
                    itinerary: [
                    "Polazak avionom, transfer i smeštaj u hotel.",
                    "Obilazak Akropolja i Partenona.",
                    "Poseta Nacionalnom arheološkom muzeju.",
                    "Šetnja kroz Plaku i Monastiraki.",
                    "Slobodan dan ili izlet u Sunion.",
                    "Povratak avionom."
                    ],
                    hotel: {
                    name: "Hotel Athena Palace",
                    stars: 5,
                    location: "Blizu Akropolja",
                    service: "Polupansion"
                    },
                    included: [
                    "Avionski prevoz",
                    "5 noćenja u hotelu",
                    "Panoramski obilazak Atine",
                    "Pratilac grupe"
                    ],
                    excluded: [
                    "Individualni troškovi",
                    "Ulaznice za znamenitosti",
                    "Putno osiguranje"
                    ]
                },
                {
                    id: 5,
                    name: "Hurgada",
                    price: 350,
                    duration: "4 noći / 5 dana",
                    category: "leto2025",
                    description: "Egipatsko letovanje u Hurgadi – sunce, more i all inclusive uživanje.",
                    image: require("@/assets/hurgada.jpg"),
                    rating: 4.4,
                    date: "2025-07-05",
                    itinerary: [
                    "Dolazak u Hurgadu, smeštaj u hotelu.",
                    "Slobodno vreme za plažu i kupanje.",
                    "Izlet brodom na Giftun ostrvo.",
                    "Safari u pustinji sa quadovima.",
                    "Povratak avionom."
                    ],
                    hotel: {
                    name: "Red Sea Resort",
                    stars: 4,
                    location: "Na obali Crvenog mora",
                    service: "All inclusive"
                    },
                    included: [
                    "Avionski prevoz",
                    "4 noći u hotelu all inclusive",
                    "Transfer aerodrom-hotel-aerodrom"
                    ],
                    excluded: [
                    "Izleti (Giftun, Safari)",
                    "Putno osiguranje",
                    "Bakšiš osoblju"
                    ]
                },
                {
                    id: 6,
                    name: "Rim",
                    price: 380,
                    duration: "5 noći / 6 dana",
                    category: "leto2025",
                    description: "Večni grad Rim – Koloseum, Forum Romanum, Vatikan i fontana di Trevi.",
                    image: require("@/assets/rim.jpg"),
                    rating: 4.3,
                    date: "2025-07-10",
                    itinerary: [
                    "Dolazak u Rim, transfer do hotela.",
                    "Poseta Koloseumu i Forumu.",
                    "Obilazak Vatikana i Sikstinske kapele.",
                    "Šetnja Trastevere i Piazza Navona.",
                    "Slobodno vreme za šoping i individualne aktivnosti.",
                    "Povratak avionom."
                    ],
                    hotel: {
                    name: "Hotel Roma Centro",
                    stars: 4,
                    location: "Blizu Termini stanice",
                    service: "Noćenje sa doručkom"
                    },
                    included: [
                    "Avionski prevoz",
                    "5 noćenja u hotelu sa doručkom",
                    "Panoramski obilazak grada"
                    ],
                    excluded: [
                    "Ulaznice za muzeje",
                    "Putno osiguranje",
                    "Individualni troškovi"
                    ]
                },  
                {
                    id: 7,
                    name: "Alpi",
                    price: 300,
                    duration: "3 noći / 4 dana",
                    category: "zima2025",
                    description: "Ski aranžman u Alpima – zima, sneg i skijanje.",
                    image: require("@/assets/alpi.jpg"),
                    rating: 4.6,
                    date: "2025-12-10",
                    itinerary: [
                    "Dolazak u Alpe, smeštaj u hotelu.",
                    "Skijanje i slobodno vreme.",
                    "Večernja degustacija lokalnih specijaliteta.",
                    "Povratak kući."
                    ],
                    hotel: { name: "Alpine Lodge", stars: 4, location: "Planinski centar", service: "Noćenje sa doručkom" },
                    included: ["Prevoz","3 noći u hotelu sa doručkom","Ski pass","Pratilac grupe"],
                    excluded: ["Individualni troškovi","Rentiranje ski opreme","Putno osiguranje"]
                },
                {
                    id: 8,
                    name: "Himalaji",
                    price: 320,
                    duration: "4 noći / 5 dana",
                    category: "zima2025",
                    description: "Ski aranžman u Himalajima – planine i avantura. Za ljubitelje opasne voznje.",
                    image: require("@/assets/himalaji.jpg"),
                    rating: 4.4,
                    date: "2025-12-15",
                    itinerary: [
                    "Dolazak u Himalaje, smeštaj.",
                    "Planinarenje i skijanje.",
                    "Izlet do lokalnog sela.",
                    "Večernja meditacija i povratak."
                    ],
                    hotel: { name: "Himalayan Retreat", stars: 4, location: "Planinski teren", service: "Polupansion" },
                    included: ["Prevoz","4 noći u hotelu sa doručkom","Ski pass","Pratilac grupe"],
                    excluded: ["Individualni troškovi","Rentiranje ski opreme","Putno osiguranje"]
                },
                {
                    id: 9,
                    name: "Jahorina",
                    price: 350,
                    duration: "5 noći / 6 dana",
                    category: "zima2025",
                    description: "Ski aranžman na Jahorini – idealno za porodice.",
                    image: require("@/assets/jahorina.jpg"),
                    rating: 4.7,
                    date: "2025-12-20",
                    itinerary: [
                    "Dolazak na Jahorinu, smeštaj u hotelu.",
                    "Skijanje i sankanje.",
                    "Večernji program i lokalna kuhinja.",
                    "Povratak kući."
                    ],
                    hotel: { name: "Jahorina Ski Resort", stars: 4, location: "Blizu ski lifta", service: "All inclusive" },
                    included: ["Prevoz","5 noći u hotelu all inclusive","Ski pass","Pratilac grupe"],
                    excluded: ["Individualni troškovi","Rentiranje ski opreme","Putno osiguranje"]
                },
                {
  id: 10,
  name: "Budimpešta",
  price: 320,
  duration: "4 noći / 5 dana",
  category: "evropa",
  description: "Uživajte u prelepom gradu Budimpešti – termalne banje, Dunav i šetnja starim delom grada.",
  image: require("@/assets/budimpesta.jpg"),
  rating: 4.5,
  date: "2025-08-15",
  itinerary: [
    "Dolazak u Budimpeštu, smeštaj u hotelu.",
    "Obilazak Budimskog zamka i Ribičkog bastiona.",
    "Šetnja po Andraši aveniji i Trgu heroja.",
    "Kupanje u termalnim banjama Széchenyi.",
    "Povratak avionom."
  ],
  hotel: { 
    name: "Hotel Budapest Central", 
    stars: 4, 
    location: "U centru grada, blizu Dunava", 
    service: "Noćenje sa doručkom" 
  },
  included: [
    "Avionski prevoz",
    "4 noći u hotelu sa doručkom",
    "Panoramski obilazak grada",
    "Pratilac grupe"
  ],
  excluded: [
    "Ulaznice za muzeje i termalne banje",
    "Individualni troškovi",
    "Putno osiguranje"
  ]
}


                ]

    };
  },
  computed: {
    sectionName() {
    const category = this.arrangement?.category || "";
    switch (category) {
      case "evropa":
        return "Evropa";
      case "leto2025":
        return "Leto 2025";
      case "zima2025":
        return "Zima 2025";
      default:
        return "Aranžmani";
    }
  },
    backRoute() {
      if (!this.arrangement) return '/aranzmani';
      const category = this.arrangement.category;
      const map = {
        evropa: '/aranzmani/evropa',
        leto2025: '/aranzmani/leto2025',
        zima2025: '/aranzmani/zima2025'
      };
      return map[category] || '/aranzmani';
    },
    arrangement() {
      const id = parseInt(this.$route.params.id);
      return this.allArrangements.find((a) => a.id === id);
    },
  },
  methods: {
    reserve(arr) {
      let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
      const exists = reservations.some((r) => r.name === arr.name && r.date === arr.date);

      if (exists) {
        this.showMessage(`Aranžman je već rezervisan!`, "alert-danger");
        return;
      }

      reservations.push({ ...arr, reservedAt: new Date().toISOString() });
      localStorage.setItem("reservations", JSON.stringify(reservations));

      this.showMessage(`Aranžman je uspešno rezervisan!`, "alert-success");
    },
    showMessage(text, type) {
      this.message.text = text;
      this.message.type = type;
      setTimeout(() => (this.message.text = ""), 3000);
    },
  },
};
</script>

<style scoped>
.btn{
  border-color:white;
}
.card-img-top {
  object-fit: cover;
  height: 400px;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
