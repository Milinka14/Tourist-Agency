<template>
  <div class="container mt-5">
    <h1 class="text-center mb-5">Travel Gallery</h1>

    <section class="mb-5">
      <hr style="height: 20px;">
      <div class="row g-4">
        <div v-for="video in videos" :key="video.id" class="col-md-4">
          <div class="video-card shadow-sm rounded overflow-hidden">
            <video controls :src="video.src" class="w-100"></video>
            <div class="p-2 bg-dark text-light text-center">
              <p class="mb-0">{{ video.title }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <hr style="height: 20px;">
      <div class="row g-4">
        <div v-for="city in cities" :key="city.name" class="col-md-4">
          <div class="city-card shadow-sm rounded overflow-hidden position-relative">

            <div :id="'carousel-' + city.name" class="carousel slide" data-bs-interval="false">
              <div class="carousel-indicators">
                <button
                  v-for="(img, index) in city.images"
                  :key="img.id"
                  type="button"
                  :data-bs-target="'#carousel-' + city.name"
                  :data-bs-slide-to="index"
                  :class="{ active: index === 0 }"
                  aria-current="true"
                  :aria-label="'Slide ' + (index + 1)"
                ></button>
              </div>

              <div class="carousel-inner">
                <div
                  v-for="(img, index) in city.images"
                  :key="img.id"
                  :class="['carousel-item', { active: index === 0 }]"
                >
                  <img :src="img.src" :alt="img.alt" class="d-block w-100 city-carousel-img" />
                </div>
              </div>

              <button class="carousel-control-prev" type="button" :data-bs-target="'#carousel-' + city.name" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
              </button>
              <button class="carousel-control-next" type="button" :data-bs-target="'#carousel-' + city.name" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
              </button>
            </div>

            <div class="p-3 city-info d-flex justify-content-between align-items-center">
              <h5 class="mb-0 city-name">{{ city.name }}</h5>
              <router-link :to="city.images[0].link" class="btn btn-light btn-sm city-btn">View</router-link>
            </div>

          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "GalleryPage",
  data() {
    return {
      videos: [
        { id: 1, title: "Paris", src: require("@/assets/video/parisVideo.mp4") },
        { id: 2, title: "Barcelona", src: require("@/assets/video/barselona.mp4") },
        { id: 3, title: "Berlin", src: require("@/assets/video/berlin.mp4") },
      ],
      cities: [
        { name: "Paris", images: [{ id: 1, src: require("@/assets/pariz.jpg"), alt: "Paris 1", link: "/en/aranzmani/1" }, { id: 2, src: require("@/assets/pariz2.jpg"), alt: "Paris 2", link: "/en/aranzmani/1" }] },
        { name: "Barcelona", images: [{ id: 3, src: require("@/assets/barselona.jpg"), alt: "Barcelona 1", link: "/en/aranzmani/2" }, { id: 4, src: require("@/assets/barselona2.jpg"), alt: "Barcelona 2", link: "/en/aranzmani/2" }] },
        { name: "Berlin", images: [{ id: 5, src: require("@/assets/berlin.jpg"), alt: "Berlin 1", link: "/en/aranzmani/3" }, { id: 6, src: require("@/assets/berlin2.jpg"), alt: "Berlin 2", link: "/en/aranzmani/3" }] },
        { name: "Athens", images: [{ id: 7, src: require("@/assets/atina.jpg"), alt: "Athens 1", link: "/en/aranzmani/4" }, { id: 8, src: require("@/assets/atina2.jpg"), alt: "Athens 2", link: "/en/aranzmani/4" }] },
        { name: "Hurghada", images: [{ id: 9, src: require("@/assets/hurgada.jpg"), alt: "Hurghada 1", link: "/en/aranzmani/5" }, { id: 10, src: require("@/assets/hurgada2.jpg"), alt: "Hurghada 2", link: "/en/aranzmani/5" }] },
        { name: "Rome", images: [{ id: 11, src: require("@/assets/rim.jpg"), alt: "Rome 1", link: "/en/aranzmani/6" }, { id: 12, src: require("@/assets/rim2.jpg"), alt: "Rome 2", link: "/en/aranzmani/6" }] },
        { name: "Alps", images: [{ id: 13, src: require("@/assets/alpi.jpg"), alt: "Alps 1", link: "/en/aranzmani/7" }, { id: 14, src: require("@/assets/alpi2.jpg"), alt: "Alps 2", link: "/en/aranzmani/7" }] },
        { name: "Himalayas", images: [{ id: 15, src: require("@/assets/himalaji.jpg"), alt: "Himalayas 1", link: "/en/aranzmani/8" }, { id: 16, src: require("@/assets/himalaji2.jpeg"), alt: "Himalayas 2", link: "/en/aranzmani/8" }] },
        { name: "Jahorina", images: [{ id: 17, src: require("@/assets/jahorina.jpg"), alt: "Jahorina 1", link: "/en/aranzmani/9" }, { id: 18, src: require("@/assets/jahorina2.jpg"), alt: "Jahorina 2", link: "/en/aranzmani/9" }] },
      ]
    };
  },
};
</script>

<style scoped>
.bg-dark{
    background-color: #212529 !important;
}
.city-card {
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
}

.city-carousel-img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.city-card:hover .city-carousel-img {
  transform: scale(1.03);
}

.city-info {
  background-color: #212529;
  border-top: 1px solid #212529;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
}

.city-name {
  color: #fff;
  font-weight: 600;
}

.city-btn {
  color: #fff !important;
  border: 1px solid #fff !important;
  background-color: transparent !important;
  font-weight: 500;
  transition: all 0.3s ease;
}

.city-btn:hover {
  background-color: #fff !important;
  color: #000 !important;
  border-color: #fff !important;
}

.carousel-indicators {
  bottom: 5px;
}

.carousel-indicators button {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.6);
  border: none;
}

.carousel-indicators .active {
  background-color: #fff;
}

.carousel-control-prev-icon,
.carousel-control-next-icon {
  background-color: rgba(0, 0, 0, 0.4);
  border-radius: 50%;
  padding: 10px;
}
</style>
