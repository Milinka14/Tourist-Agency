<template>
  <div class="container my-5" v-if="arrangement">
    
    
    <div class="row">
      
      <!-- Main content -->
      <div class="col-lg-9">
        <div class="d-flex align-items-center mb-4 position-relative">
  <router-link
    :to="backRoute"
    class="btn btn-outline-primary btn-sm position-absolute start-0 back-btn"
  >
    ← Back to {{ sectionName }}
  </router-link>

  <h2 class="text-center flex-grow-1">{{ arrangement.name }}</h2>
</div>

        <div class="card shadow-lg mx-auto border-0">
          <img :src="arrangement.image" class="card-img-top rounded-top" />

          <div class="card-body">
            <div class="row mb-4 text-center">
              <div class="col-md-3">
                <h5>Price</h5>
                <p class="fw-bold text-primary">{{ arrangement.price }} €</p>
              </div>
              <div class="col-md-3">
                <h5>Date</h5>
                <p>{{ arrangement.date }}</p>
              </div>
              <div class="col-md-3">
                <h5>Duration</h5>
                <p>{{ arrangement.duration }}</p>
              </div>
              <div class="col-md-3">
                <h5>Rating</h5>
                <p>⭐ {{ arrangement.rating }}/5</p>
              </div>
            </div>

            <h4>Arrangement Description</h4>
            <p>{{ arrangement.description }}</p>

            <h4 class="mt-4">Travel Itinerary</h4>
            <ul class="list-group list-group-flush mb-4">
              <li v-for="(day, i) in arrangement.itinerary" :key="i" class="list-group-item">
                <strong>Day {{ i+1 }}:</strong> {{ day }}
              </li>
            </ul>

            <h4>Accommodation</h4>
            <p><strong>Hotel:</strong> {{ arrangement.hotel.name }} ({{ arrangement.hotel.stars }}★)</p>
            <p><strong>Location:</strong> {{ arrangement.hotel.location }}</p>
            <p><strong>Service:</strong> {{ arrangement.hotel.service }}</p>

            <div class="row mt-4">
              <div class="col-md-6">
                <h5>Included in Price</h5>
                <ul>
                  <li v-for="(inc, i) in arrangement.included" :key="i">{{ inc }}</li>
                </ul>
              </div>
              <div class="col-md-6">
                <h5>Not Included</h5>
                <ul>
                  <li v-for="(exc, i) in arrangement.excluded" :key="i">{{ exc }}</li>
                </ul>
              </div>
            </div>
            
            <div class="mt-4 d-flex justify-content-center" style="padding-bottom: 15px;">
              <button class="btn btn-success btn-lg" @click="reserve(arrangement)">
                Book Arrangement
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
    <p>Arrangement not found.</p>
    <router-link to="/en/aranzmani" class="btn btn-secondary mt-3">Back</router-link>
  </div>
</template>

<script>
import AranzmaniNav from "@/components/AranzmaniNavENG.vue";

export default {
  name: "AranzmanStranicaENG",
  components: { AranzmaniNav },
  data() {
    return {
      message: { text: "", type: "" },
      allArrangements: [
  {
    id: 1,
    name: "Paris",
    price: 500,
    duration: "5 nights / 6 days",
    category: "evropa",
    description: "Experience romantic Paris! Visit the Eiffel Tower, Louvre and enjoy a walk along the Seine.",
    image: require("@/assets/pariz.jpg"),
    rating: 4.5,
    date: "2025-10-10",
    itinerary: [
      "Departure by plane from Belgrade, transfer to hotel.",
      "Visit the Eiffel Tower and Trocadero Square.",
      "Visit the Louvre and Orsay Museum.",
      "Free day for shopping on the Champs-Élysées.",
      "Excursion to Versailles.",
      "Return flight to Belgrade."
    ],
    hotel: {
      name: "Hotel Le Paris",
      stars: 4,
      location: "In the center of Paris, near the metro station",
      service: "Bed and breakfast"
    },
    included: [
      "Flight tickets",
      "5 nights at hotel with breakfast",
      "Airport – hotel – airport transfer",
      "Group guide"
    ],
    excluded: [
      "Personal expenses",
      "Museum tickets",
      "Travel insurance"
    ]
  },
  {
    id: 2,
    name: "Barcelona",
    price: 450,
    duration: "6 nights / 7 days",
    category: "evropa",
    description: "Colorful and lively Barcelona – Gaudi's art, walk along La Rambla and enjoy the beaches.",
    image: require("@/assets/barselona.jpg"),
    rating: 4.6,
    date: "2025-06-15",
    itinerary: [
      "Arrival in Barcelona, hotel check-in.",
      "Visit Sagrada Familia and Park Guell.",
      "Walk along La Rambla and visit La Boqueria market.",
      "Excursion to Montserrat.",
      "Free day for swimming and beach.",
      "Return flight."
    ],
    hotel: {
      name: "Hotel Barcelona Sun",
      stars: 4,
      location: "Near city center and beach",
      service: "Half board"
    },
    included: [
      "Flight tickets",
      "6 nights at hotel with breakfast",
      "Panoramic tour of Barcelona",
      "Group guide"
    ],
    excluded: [
      "Museum tickets",
      "Travel insurance",
      "Lunches and dinners"
    ]
  },
  {
    id: 3,
    name: "Berlin",
    price: 300,
    duration: "3 nights / 4 days",
    category: "evropa",
    description: "Modern Berlin – Brandenburg Gate, Reichstag and nightlife in the city center.",
    image: require("@/assets/berlin.jpg"),
    rating: 4.2,
    date: "2025-06-20",
    itinerary: [
      "Arrival in Berlin, hotel check-in.",
      "Visit Brandenburg Gate and Reichstag.",
      "Museum Island and Checkpoint Charlie.",
      "Free time for shopping and return flight."
    ],
    hotel: {
      name: "Hotel Central Berlin",
      stars: 3,
      location: "Near Alexanderplatz",
      service: "Bed and breakfast"
    },
    included: [
      "Flight tickets",
      "3 nights at hotel with breakfast",
      "Panoramic city tour"
    ],
    excluded: [
      "Museum tickets",
      "Personal expenses",
      "Travel insurance"
    ]
  },
  {
    id: 4,
    name: "Athens",
    price: 400,
    duration: "5 nights / 6 days",
    category: "leto2025",
    description: "Ancient Athens – visit the Acropolis, Plaka and enjoy Greek cuisine.",
    image: require("@/assets/atina.jpg"),
    rating: 4.7,
    date: "2025-07-01",
    itinerary: [
      "Departure by plane, transfer and hotel check-in.",
      "Visit the Acropolis and Parthenon.",
      "Visit the National Archaeological Museum.",
      "Walk through Plaka and Monastiraki.",
      "Free day or excursion to Sounion.",
      "Return flight."
    ],
    hotel: {
      name: "Hotel Athena Palace",
      stars: 5,
      location: "Near the Acropolis",
      service: "Half board"
    },
    included: [
      "Flight tickets",
      "5 nights at hotel",
      "Panoramic Athens tour",
      "Group guide"
    ],
    excluded: [
      "Personal expenses",
      "Entrance tickets to attractions",
      "Travel insurance"
    ]
  },
  {
    id: 5,
    name: "Hurghada",
    price: 350,
    duration: "4 nights / 5 days",
    category: "leto2025",
    description: "Egyptian vacation in Hurghada – sun, sea and all inclusive enjoyment.",
    image: require("@/assets/hurgada.jpg"),
    rating: 4.4,
    date: "2025-07-05",
    itinerary: [
      "Arrival in Hurghada, hotel check-in.",
      "Free time for beach and swimming.",
      "Boat trip to Giftun Island.",
      "Desert safari with quads.",
      "Return flight."
    ],
    hotel: {
      name: "Red Sea Resort",
      stars: 4,
      location: "On the Red Sea coast",
      service: "All inclusive"
    },
    included: [
      "Flight tickets",
      "4 nights at all-inclusive hotel",
      "Airport-hotel-airport transfer"
    ],
    excluded: [
      "Excursions (Giftun, Safari)",
      "Travel insurance",
      "Staff gratuities"
    ]
  },
  {
    id: 6,
    name: "Rome",
    price: 380,
    duration: "5 nights / 6 days",
    category: "leto2025",
    description: "Eternal city Rome – Colosseum, Roman Forum, Vatican and Trevi Fountain.",
    image: require("@/assets/rim.jpg"),
    rating: 4.3,
    date: "2025-07-10",
    itinerary: [
      "Arrival in Rome, transfer to hotel.",
      "Visit the Colosseum and Forum.",
      "Visit Vatican and Sistine Chapel.",
      "Walk in Trastevere and Piazza Navona.",
      "Free time for shopping and individual activities.",
      "Return flight."
    ],
    hotel: {
      name: "Hotel Roma Centro",
      stars: 4,
      location: "Near Termini station",
      service: "Bed and breakfast"
    },
    included: [
      "Flight tickets",
      "5 nights at hotel with breakfast",
      "Panoramic city tour"
    ],
    excluded: [
      "Museum tickets",
      "Travel insurance",
      "Personal expenses"
    ]
  },
  {
    id: 7,
    name: "Alps",
    price: 300,
    duration: "3 nights / 4 days",
    category: "zima2025",
    description: "Ski trip in the Alps – winter, snow and skiing.",
    image: require("@/assets/alpi.jpg"),
    rating: 4.6,
    date: "2025-12-10",
    itinerary: [
      "Arrival in the Alps, hotel check-in.",
      "Skiing and free time.",
      "Evening tasting of local specialties.",
      "Return home."
    ],
    hotel: { name: "Alpine Lodge", stars: 4, location: "Mountain center", service: "Bed and breakfast" },
    included: ["Transport","3 nights at hotel with breakfast","Ski pass","Group guide"],
    excluded: ["Personal expenses","Ski equipment rental","Travel insurance"]
  },
  {
    id: 8,
    name: "Himalayas",
    price: 320,
    duration: "4 nights / 5 days",
    category: "zima2025",
    description: "Ski trip in the Himalayas – mountains and adventure. For thrill-seekers.",
    image: require("@/assets/himalaji.jpg"),
    rating: 4.4,
    date: "2025-12-15",
    itinerary: [
      "Arrival in the Himalayas, hotel check-in.",
      "Hiking and skiing.",
      "Excursion to a local village.",
      "Evening meditation and return."
    ],
    hotel: { name: "Himalayan Retreat", stars: 4, location: "Mountain terrain", service: "Half board" },
    included: ["Transport","4 nights at hotel with breakfast","Ski pass","Group guide"],
    excluded: ["Personal expenses","Ski equipment rental","Travel insurance"]
  },
  {
    id: 9,
    name: "Jahorina",
    price: 350,
    duration: "5 nights / 6 days",
    category: "zima2025",
    description: "Ski trip at Jahorina – perfect for families.",
    image: require("@/assets/jahorina.jpg"),
    rating: 4.7,
    date: "2025-12-20",
    itinerary: [
      "Arrival at Jahorina, hotel check-in.",
      "Skiing and sledding.",
      "Evening program and local cuisine.",
      "Return home."
    ],
    hotel: { name: "Jahorina Ski Resort", stars: 4, location: "Near ski lift", service: "All inclusive" },
    included: ["Transport","5 nights at all-inclusive hotel","Ski pass","Group guide"],
    excluded: ["Personal expenses","Ski equipment rental","Travel insurance"]
  },
  {
  id: 10,
  name: "Budapest",
  price: 320,
  duration: "4 nights / 5 days",
  category: "evropa",
  description: "Enjoy the beautiful city of Budapest – thermal baths, the Danube and a stroll through the old town.",
  image: require("@/assets/budimpesta.jpg"),
  rating: 4.5,
  date: "2025-08-15",
  itinerary: [
    "Arrival in Budapest, hotel check-in.",
    "Visit Buda Castle and Fisherman's Bastion.",
    "Walk along Andrássy Avenue and Heroes' Square.",
    "Relax in Széchenyi thermal baths.",
    "Return flight."
  ],
  hotel: { 
    name: "Hotel Budapest Central", 
    stars: 4, 
    location: "In the city center, near the Danube", 
    service: "Bed and breakfast" 
  },
  included: [
    "Flight tickets",
    "4 nights at hotel with breakfast",
    "Panoramic city tour",
    "Group guide"
  ],
  excluded: [
    "Tickets for museums and thermal baths",
    "Personal expenses",
    "Travel insurance"
  ]
}

],
    };
  },
  computed: {
    sectionName() {
    const category = this.arrangement?.category || "";
    switch (category) {
      case "evropa":
        return "Europe";
      case "leto2025":
        return "Summer 2025";
      case "zima2025":
        return "Winter 2025";
      default:
        return "Aranžmani";
    }
  },
    arrangement() {
      const id = parseInt(this.$route.params.id);
      return this.allArrangements.find(a => a.id === id);
    },
    backRoute() {
      if (!this.arrangement) return '/en/aranzmani';
      const category = this.arrangement.category;
      const map = {
        evropa: '/en/aranzmani/evropa',
        leto2025: '/en/aranzmani/leto2025',
        zima2025: '/en/aranzmani/zima2025'
      };
      return map[category] || '/en/aranzmani';
    }
  },
  methods: {
    reserve(arr) {
      let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
      const exists = reservations.some(r => r.name === arr.name && r.date === arr.date);

      if (exists) {
        this.showMessage(`This arrangement has already been booked!`, "alert-danger");
        return;
      }

      reservations.push({ ...arr, reservedAt: new Date().toISOString() });
      localStorage.setItem("reservations", JSON.stringify(reservations));

      this.showMessage(`Arrangement successfully booked!`, "alert-success");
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