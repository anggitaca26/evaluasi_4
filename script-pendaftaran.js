const scriptURL = "https://script.google.com/macros/s/AKfycbyM6q_pbXx6eqY5wXgEajKyvptg85XsrKTYOVT77c4Tq84FjiUjlNlNSqbWTixCjAcU4Q/exec";

document.getElementById("formPendaftaran").addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData();
  formData.append("nama", document.getElementById("nama").value);
  formData.append("program", document.getElementById("program").value);
  formData.append("nik", document.getElementById("nik").value);
  formData.append("alamat", document.getElementById("alamat").value);
  formData.append("whatsapp", document.getElementById("wa").value);

  fetch(scriptURL, {
    method: "POST",
    body: formData
  })
  .then(() => {
    alert("✔ Data berhasil dikirim!");
    document.getElementById("formPendaftaran").reset();
  })
  .catch(() => {
    alert("✖ Gagal mengirim data!");
  });
});
