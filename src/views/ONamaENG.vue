<template>
  <div class="container my-4">
    <h2 class="text-center mb-4">About Us</h2>

    <p class="lead text-center">
      Our travel arrangements website stands out for quality, simplicity, and the trust we have built with our users. We have received multiple awards for innovation and design, and our goal is to provide you with the easiest path to the perfect vacation.
    </p>

    <div class="alert alert-success text-center" role="alert">
      <strong>Nemanja Nedović:</strong> "This website is awesome! Booking is fast and easy, just like a three-pointer against Partizan!"
    </div>

    <div class="row text-center align-items-center mb-4">
      <div class="col-md-4 mb-3">
        <img src="../assets/nagrada.png" alt="Left Award" class="nagrada-img" />
        <p><em>Award for Best Travel Website 2019</em></p>
      </div>

      <div class="col-md-4 mb-3">
        <img src="../assets/tim.jpg" alt="Our Team" class="team-img rounded" />
        <p><em>Our hardworking team</em></p>
      </div>

      <div class="col-md-4 mb-3">
        <img src="../assets/nagrada2.png" alt="Right Award" class="nagrada-img" />
        <p><em>Award for Best Travel Website 2022</em></p>
      </div>
    </div>

    <div class="mb-4">
      <h5 class="mb-3 text-center">Our Locations</h5>
      <iframe 
        src="https://www.google.com/maps/d/u/0/embed?mid=1dL7_OOty3uNnBemJSmxYWKeMQCgIT2M&ehbc=2E312F&noprof=1"
        width="100%" 
        height="450"
        style="border:0;" 
        allowfullscreen=""
      ></iframe>
    </div>

    <div class="text-center">
      <p><strong>Contact Phone 1:</strong> +381 11 6666666</p>
      <p><strong>Contact Phone 2:</strong> +381 66 1111111</p>
      <p><strong>Email:</strong> MaMiTravel@gmail.rs</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "AboutUs"
};
</script>

<style scoped>
.alert {
  font-style: italic;
}

.nagrada-img {
  max-width: 200px;
  height: auto;
  object-fit: contain;
  display: block;
  margin: 0 auto;
}

.team-img {
  max-width: 100%;
  height: auto;
  object-fit: cover;
  display: block;
  margin: 0 auto;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}
</style>
