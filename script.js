const teksSapaan = document.getElementById("sapaan");
const dataNama = document.getElementById("input-nama");
const tombolSimpan = document.getElementById("tombol-simpan");

tombolSimpan.addEventListener("click", function() {
  const namaBaru = dataNama.value;
  teksSapaan.textContent = "Selamat Datang, " + namaBaru + "!";
});
