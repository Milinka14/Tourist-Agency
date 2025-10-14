<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container d-flex align-items-center justify-content-between">

       

        <!-- Logo -->
        <div class="d-flex align-items-center">
          <router-link :to="getLangPrefix() + '/'" class="d-flex align-items-center">
            <img src="@/assets/pngegg.png" alt="Logo" class="logo-img me-2" />
          </router-link>
          <router-link class="navbar-brand mb-0 h1" :to="getLangPrefix() + '/'"><b>MaMi Travel</b></router-link>
        </div>

        <!-- Hamburger -->
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Menu Links -->
        <div id="navMenu" class="collapse navbar-collapse">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item me-3">
              <router-link class="nav-link" :to="getLangPrefix() + '/'" @click="resetClicked">{{ currentLanguage === 'en' ? 'Home' : 'Početna' }}</router-link>
            </li>
            <li class="nav-item me-3">
              <router-link class="nav-link" :to="getLangPrefix() + '/galerija'" @click="resetClicked">{{ currentLanguage === 'en' ? 'Gallery' : 'Galerija' }}</router-link>
            </li>

            <!-- Mega Menu Aranžmani -->
            <li class="nav-item dropdown dropdown-hover position-static me-3"
                @mouseenter="hoverDropdown"
                @mouseleave="startCloseTimeout"
                ref="dropdownParent"
            >
              <a class="nav-link dropdown-toggle" href="#" role="button" :class="{ 'active-tab': isAnyClicked }">
                {{ currentLanguage === 'en' ? 'Arrangements' : 'Aranžmani' }}
              </a>

              <div class="dropdown-menu mega-dropdown p-4 mt-0" 
                   :class="{ show: hoveredCategory }"
                   @mouseenter="cancelCloseTimeout"
                   @mouseleave="startCloseTimeout"
                   ref="dropdownMenu"
              >
                <div class="row">

                  <div class="col-md-4">
                    <h6 class="text-light mb-3">{{ currentLanguage === 'en' ? 'Categories' : 'Kategorije' }}</h6>
                    <router-link class="dropdown-item" :to="getLangPrefix() + '/aranzmani/evropa'" @mouseenter="hoveredCategory = 'evropa'" @click="handleClick">{{ currentLanguage === 'en' ? 'Europe' : 'Evropa' }}</router-link>
                    <router-link class="dropdown-item" :to="getLangPrefix() + '/aranzmani/leto2025'" @mouseenter="hoveredCategory = 'leto2025'" @click="handleClick">{{ currentLanguage === 'en' ? 'Summer 2025' : 'Leto 2025' }}</router-link>
                    <router-link class="dropdown-item" :to="getLangPrefix() + '/aranzmani/zima2025'" @mouseenter="hoveredCategory = 'zima2025'" @click="handleClick">{{ currentLanguage === 'en' ? 'Winter 2025' : 'Zima 2025' }}</router-link>
                  </div>

                  <div class="col-md-8">
                    <h6 class="text-light mb-3">{{ currentLanguage === 'en' ? 'Popular Cities' : 'Popularni gradovi' }}</h6>
                    <div class="row g-3">
                      <div class="col-4" v-for="city in filteredCities" :key="city.name">
                        <router-link class="city-link d-block text-center" :to="getLangPrefix() + city.link" @click="handleClick">
                          <img :src="city.image" class="img-fluid rounded mb-2 city-img" />
                          <p class="text-light mb-0">{{ city.name }}</p>
                        </router-link>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </li>

            <li class="nav-item me-3">
              <router-link class="nav-link" :to="getLangPrefix() + '/nalog'" @click="resetClicked">{{ currentLanguage === 'en' ? 'My Account' : 'Moj Nalog' }}</router-link>
            </li>

            <li class="nav-item">
              <router-link class="nav-link" :to="getLangPrefix() + '/onama'" @click="resetClicked">{{ currentLanguage === 'en' ? 'About Us' : 'O nama' }}</router-link>
            </li>
          </ul>
           <!-- Language Switch -->
        <div class="language-switch text-end mb-3 d-flex gap-2">
  <button @click="setLanguage('sr')" class="btn btn-outline-secondary btn-sm flag-btn">
    <img src="@/assets/serbia.png" alt="SRB" />
  </button>
  <button @click="setLanguage('en')" class="btn btn-outline-secondary btn-sm flag-btn">
    <img src="@/assets/uk.png" alt="ENG" />
  </button>
</div>
        </div>
      </div>
    </nav>

    <router-view />

    <footer class="bg-dark text-light text-center py-3 mt-5">
      <p>&copy; 2025 Turistička agencija MaMi Travel</p>
    </footer>
  </div>
</template>

<script>
import { ref, computed, nextTick } from 'vue';

export default {
  name: "AppNavbar",
  data() {
    return {
      currentLanguage: 'sr'
    };
  },
  methods: {
    setLanguage(lang) {
    this.currentLanguage = lang;

    // prebaci na novu rutu
    const currentPath = this.$route.fullPath;

    // ako smo već na /en/... ili /..., izračunaj novu rutu
    let newPath;
    if(lang === 'en') {
      if(!currentPath.startsWith('/en')) {
        newPath = '/en' + currentPath;
      } else {
        newPath = currentPath;
      }
    } else {
      // srp
      if(currentPath.startsWith('/en')) {
        newPath = currentPath.replace('/en','');
      } else {
        newPath = currentPath;
      }
    }
    this.$router.push(newPath);
  },
    getLangPrefix() {
      return this.currentLanguage === 'en' ? '/en' : '';
    }
  },
  setup() {
    const hoveredCategory = ref(null);
    const isAnyClicked = ref(false);
    let closeTimeout = null;
    const dropdownParent = ref(null);
    const dropdownMenu = ref(null);

    const cities = [
      { name: "Paris", image: require("@/assets/pariz.jpg"), link: "/aranzmani/1", category: "evropa" },
      { name: "Berlin", image: require("@/assets/berlin.jpg"), link: "/aranzmani/3", category: "evropa" },
      { name: "Barselona", image: require("@/assets/barselona.jpg"), link: "/aranzmani/2", category: "evropa" },
      { name: "Hurgada", image: require("@/assets/hurgada.jpg"), link: "/aranzmani/5", category: "leto2025" },
      { name: "Rim", image: require("@/assets/rim.jpg"), link: "/aranzmani/6", category: "leto2025" },
      { name: "Atina", image: require("@/assets/atina.jpg"), link: "/aranzmani/4", category: "leto2025" },
      { name: "Alpi", image: require("@/assets/alpi.jpg"), link: "/aranzmani/7", category: "zima2025" },
      { name: "Himalaji", image: require("@/assets/himalaji.jpg"), link: "/aranzmani/8", category: "zima2025" },
      { name: "Jahorina", image: require("@/assets/jahorina.jpg"), link: "/aranzmani/9", category: "zima2025" },
    ];

    const filteredCities = computed(() => {
      return hoveredCategory.value ? cities.filter(city => city.category === hoveredCategory.value) : [];
    });

    const hoverDropdown = () => {
      if (!hoveredCategory.value) hoveredCategory.value = 'evropa';
      clearTimeout(closeTimeout);
      centerDropdown();
    };
    const startCloseTimeout = () => {
      clearTimeout(closeTimeout);
      closeTimeout = setTimeout(() => hoveredCategory.value = null, 200);
    };
    const cancelCloseTimeout = () => clearTimeout(closeTimeout);
    const closeDropdown = () => { hoveredCategory.value = null; };
    const handleClick = () => { closeDropdown(); isAnyClicked.value = true; };
    const resetClicked = () => { isAnyClicked.value = false; closeDropdown(); };
    const centerDropdown = () => {
      nextTick(() => {
        if (dropdownParent.value && dropdownMenu.value) {
          const parentRect = dropdownParent.value.getBoundingClientRect();
          dropdownMenu.value.style.left = `${parentRect.left + parentRect.width/2}px`;
          dropdownMenu.value.style.transform = `translateX(-50%) translateY(0)`; 
        }
      });
    };

    return { hoveredCategory, filteredCities, hoverDropdown, startCloseTimeout, cancelCloseTimeout, closeDropdown, handleClick, isAnyClicked, resetClicked, dropdownParent, dropdownMenu };
  }
};
</script>




<style scoped>


.flag-btn {
  border: none;
  padding: 0;
  background: none;
  cursor: pointer;
  height: 1.2rem;       /* približno isto kao visina navbar linka */
  width: auto;           /* automatski da proporcija ostane */
}

.flag-btn img {
  height: 100%;
  width: auto;
  display: block;
}

.flag-btn.active {
  outline: 2px solid #0d6efd; /* marker aktivnog jezika */
  border-radius: 2px;
}

.dropdown-item {
  color: #adb5bd !important; /* svetlo-siva */
  transition: color 0.2s ease, background-color 0.2s ease;
}

/* Hover efekt */
.dropdown-item:hover {
  color: #fff !important;          /* bela slova na hover */
  background-color: #495057 !important;
}

/* Aktivni jezik */
.dropdown-item.active {
  color: #fff !important;          /* bela slova */
  font-weight: bold;
  background-color: #212529 !important;
}
.logo-img { height: 100px; object-fit: contain; }
.navbar-brand { font-weight: bold; font-size: 1.8rem; color: #fff !important;   text-transform: none !important;
 }
.nav-link { font-size: 0.8rem; color: #fff !important; }
.nav-link.router-link-active,
.nav-link:hover { color: #bec3c7 !important; }

.mega-dropdown {
  width: 700px;
  background-color: #343a40;
  border-radius: 10px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(15px);
  transition: all 0.25s ease;
  padding: 20px;
  position: absolute;
  z-index: 1000;
}

.mega-dropdown.show {
  display: block !important;
  opacity: 1;
  visibility: visible;
}

.city-img { 
  width: 100%;
  height: 100px;
  object-fit: cover;
  border-radius: 6px;
  transition: transform 0.3s ease; 
}

.city-link:hover .city-img { 
  transform: scale(1.05);
 }

.dropdown-item {
  color: #fff !important;
  font-size: 0.85rem; 
  padding: 9px 10px; 
  border-radius: 5px;
  transition: background-color 0.2s ease;
}

.dropdown-item:hover {
  background-color: #495057; 
  color: #bec3c7 !important;
}

.active-tab {
  color: #bec3c7 !important;
  border-radius: 5px;
}

.navbar { 
  background-color: #212529 !important;
}
</style>
