const teksSapaan = document.getElementById("sapaan");
const dataNama = document.getElementById("input-nama");
const tombolSimpan = document.getElementById("tombol-simpan");

const namaTersimpan = localStorage.getItem("namaUser");

if (namaTersimpan) {
  teksSapaan.textContent = "Selamat Datang, " + namaTersimpan + "!";
}

tombolSimpan.addEventListener("click", function() {
  const namaBaru = dataNama.value;
  localStorage.setItem("namaUser", namaBaru);
  teksSapaan.textContent = "Selamat Datang, " + namaBaru + "!";
});
