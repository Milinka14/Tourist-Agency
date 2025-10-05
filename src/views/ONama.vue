<template>
  <div class="container my-4">
    <h2 class="text-center mb-4">O nama</h2>

    <p class="lead text-center">
Naš sajt za turističke aranžmane ističe se kvalitetom, jednostavnošću i poverenjem koje smo izgradili kod naših korisnika. Dobitnici smo više nagrada za inovativnost i dizajn, a naš cilj je da vam omogućimo najlakši put do savršenog odmora.    </p>

    <div class="alert alert-success text-center" role="alert">
      <strong>Nemanja Nedović:</strong> "Ovo je šmekerski sajt! Rezervacija je brza i jednostavna, baš kao trojka za pobedu protiv Partizana!"
    </div>

    <div class="row text-center align-items-center mb-4">
      <div class="col-md-4 mb-3">
        <img src="../assets/nagrada.png" alt="Nagrada levo" class="nagrada-img" />
        <p><em>Nagrada za najbolji turisticki sajt 2019.</em></p>
      </div>

      <div class="col-md-4 mb-3">
        <img src="https://via.placeholder.com/400x250?text=Na%C5%A1+tim" alt="Naš tim" class="team-img rounded" />
        <p><em>Naš vredni tim</em></p>
      </div>

      <div class="col-md-4 mb-3">
        <img src="../assets/nagrada2.png" alt="Nagrada desno" class="nagrada-img" />
        <p><em>Nagrada za najbolji turistički sajt 2022.</em></p>
      </div>
    </div>

    <div class="mb-4">
      <h5 class="mb-3 text-center">Naše lokacije</h5>
      <iframe 
        src="https://www.google.com/maps/d/u/0/embed?mid=1dL7_OOty3uNnBemJSmxYWKeMQCgIT2M&ehbc=2E312F&noprof=1"
        width="100%" 
        height="450"
        style="border:0;" 
        allowfullscreen=""
      ></iframe>
    </div>

    <div class="text-center">
      <p><strong>Kontakt telefon 1:</strong> +381 11 6666666</p>
      <p><strong>Kontakt telefon 2:</strong> +381 66 1111111</p>
      <p><strong>Email:</strong> MaMiTravel@gmail.rs</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "ONama"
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
