<template>
  <aside class="sidebar bg-white shadow rounded p-3">
    <h4 class="text-center mb-4 font-semibold">🌍 Our Arrangements</h4>

    <div
      v-for="(group, index) in groupedArrangements"
      :key="index"
      class="mb-2"
    >
      <div
        class="d-flex justify-content-between align-items-center group-header py-2 px-2 rounded"
        @click="toggleGroup(index)"
      >
        <h6 class="mb-0">{{ group.name }}</h6>
        <span class="arrow" :class="{ open: openGroups[index] }">▼</span>
      </div>

      <transition name="fade">
        <ul
          v-if="openGroups[index]"
          class="list-unstyled ms-2 mt-2"
        >
          <li
            v-for="a in group.items"
            :key="a.id"
            class="py-1 px-2 rounded d-flex justify-content-between align-items-center sidebar-item"
            :class="{ active: a.id === currentId }"
          >
            <router-link
              :to="`/en/aranzmani/${a.id}`"
              class="text-decoration-none flex-grow-1"
              :class="{
                'text-primary fw-semibold': a.id === currentId,
                'text-dark': a.id !== currentId
              }"
              @click="scrollToTop"
            >
              {{ a.name }}
            </router-link>
            <small class="text-muted">{{ a.price }}€</small>
          </li>
        </ul>
      </transition>
    </div>
  </aside>
</template>

<script>
export default {
  name: "AranzmaniNavENG",
  props: {
    currentId: Number,
  },
  data() {
    return {
      groupedArrangements: [
        {
          name: "Europe",
          items: [
            { id: 1, name: "Paris", price: 500 },
            { id: 2, name: "Barcelona", price: 450 },
            { id: 3, name: "Berlin", price: 300 },
          ],
        },
        {
          name: "Summer 2025",
          items: [
            { id: 4, name: "Athens", price: 400 },
            { id: 5, name: "Hurghada", price: 350 },
            { id: 6, name: "Rome", price: 380 },
          ],
        },
        {
          name: "Winter 2025",
          items: [
            { id: 7, name: "Alps", price: 300 },
            { id: 8, name: "Himalayas", price: 320 },
            { id: 9, name: "Jahorina", price: 350 },
          ],
        },
      ],
      openGroups: [],
    };
  },
   watch: {
    currentId: {
      immediate: true,
      handler(newId) {
        // zatvori sve grupe
        this.openGroups = this.groupedArrangements.map(() => false);

        // otvori grupu koja sadrži trenutni aranžman
        this.groupedArrangements.forEach((group, index) => {
          if (group.items.some(item => item.id === newId)) {
            this.openGroups[index] = true;
          }
        });
      },
    },
  },
  methods: {
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    toggleGroup(index) {
      this.openGroups[index] = !this.openGroups[index];
    },
  },
};
</script>

<style scoped>
.sidebar {
  position: sticky;
  top: 90px;
  max-height: 85vh;
  overflow-y: auto;
  transition: all 0.3s ease;
}

.group-header {
  cursor: pointer;
  background-color: #f8f9fa;
  transition: background 0.2s ease;
  user-select: none;
}

.group-header:hover {
  background-color: #eef3f8;
}

.arrow {
  font-size: 0.8rem;
  transition: transform 0.3s ease;
}

.arrow.open {
  transform: rotate(180deg);
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.1s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}

.sidebar-item {
  cursor: pointer;
  transition: background 0.2s ease;
}

.sidebar-item:hover {
  background: #f5f7fa;
}

.sidebar-item.active {
  background-color: #e9f2ff;
  border-left: 3px solid #0d6efd;
}
</style>
