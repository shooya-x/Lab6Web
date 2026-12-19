# Praktikum DOM dan Event

Repo ini berisi latihan DOM dan event handling dari Praktikum 6, lalu ditutup dengan mini project form pendaftaran workshop.

## Tujuan

1. Memahami DOM sebagai representasi halaman HTML yang bisa dibaca dan diubah JavaScript.
2. Memilih elemen lewat `id`, class, atau selector CSS.
3. Mengubah teks, atribut, class, dan gaya elemen.
4. Menangani event pengguna dengan `addEventListener()`.
5. Membuat validasi form beserta pesan untuk tiap kondisi input.
6. Membuat halaman interaktif dengan minimal tiga fitur yang berjalan.

## Struktur File

```text
Lab6Web/
├─ index.html                 Halaman latihan (Langkah 1–7)
├─ style.css                  Gaya untuk halaman latihan
├─ script.js                  Logika DOM dan event latihan
├─ README.md                  Dokumentasi praktikum
├─ screenshots/               Bukti hasil setiap langkah
└─ workshop-registration/     Mini project
   ├─ registration.html       Halaman form pendaftaran workshop
   ├─ style.css               Gaya form (responsif desktop & mobile)
   └─ script.js               Validasi, ringkasan, notifikasi, reset
```

## Langkah 1: Membuat `index.html`

Langkah pertama cuma menyiapkan tiga elemen: judul, paragraf pesan, dan tombol. Tiap elemen diberi `id` agar bisa diambil JavaScript dengan `getElementById`. `defer` pada tag script membuat `script.js` dieksekusi setelah HTML selesai dibaca, jadi elemennya sudah tersedia saat script jalan.

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Praktikum DOM dan Event</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <h1 id="judul">Latihan DOM</h1>
  <p id="pesan">Belum ada tindakan.</p>
  <button id="tombolAksi" type="button">Klik Saya</button>
</body>
</html>
```

![Hasil langkah 1](screenshots/step1.png)

## Langkah 2: Mengubah teks dengan DOM

Buat `script.js`, lalu isi judul dan paragraf lewat `textContent`. Teks yang dimasukkan dengan `textContent` dianggap teks biasa, bukan HTML, jadi aman untuk isi yang datang dari pengguna. `innerHTML` bisa mengeksekusi markup, karena itu sebaiknya dihindari untuk input yang tidak dipercaya.

```js
const judul = document.getElementById("judul");
const pesan = document.getElementById("pesan");

judul.textContent = "Belajar JavaScript DOM";
pesan.textContent = "Konten berhasil diubah oleh JavaScript.";
```

![Hasil langkah 2](screenshots/step2.png)

## Langkah 3: Event click

Tambahkan listener `click` ke tombol. Setiap klik, isi `#pesan` diganti dengan jam saat itu dari `new Date().toLocaleTimeString()`.

```js
const tombol = document.getElementById("tombolAksi");
const pesan = document.getElementById("pesan");

tombol.addEventListener("click", function () {
  pesan.textContent = "Tombol diklik pada " + new Date().toLocaleTimeString();
});
```

![Hasil langkah 3](screenshots/step3.png)

## Langkah 4: Mengubah kelas dan gaya CSS

`classList.toggle()` menambah class kalau belum ada dan menghapusnya kalau sudah ada. Satu tombol jadi bisa dipakai untuk menyalakan sekaligus mematikan gaya. Aturan tampilannya tetap di CSS, bukan di atribut `style`, supaya logika dan tampilan tidak bercampur.

### `index.html`

```html
<p id="teksGaya">Ini adalah teks yang bisa diubah gayanya.</p>
<button id="tombolGaya" type="button">Ubah Gaya</button>
```

### `style.css`

```css
.highlight {
  color: #173f75;
  background-color: #e6f1ff;
  border-left: 4px solid #3478c8;
  padding: 12px;
}

.teks-besar {
  font-size: 1.4rem;
}
```

### `script.js`

```js
const tombolGaya = document.getElementById("tombolGaya");
const teksGaya = document.getElementById("teksGaya");

tombolGaya.addEventListener("click", function () {
  teksGaya.classList.toggle("highlight");
  teksGaya.classList.toggle("teks-besar");
});
```

![Hasil langkah 4](screenshots/step4.png)
![Hasil langkah 4 setelah diubah](screenshots/step4-1.png)

## Langkah 5: Event input dan penghitung karakter

Event `input` jalan setiap kali isi kolom berubah, termasuk saat menghapus atau menempel teks. `value.length` memberi jumlah karakter, lalu angkanya ditampilkan di `#jumlahKarakter`.

### `index.html`

```html
<label for="namaInput">Nama:</label>
<input type="text" id="namaInput" maxlength="40">
<p>Jumlah karakter: <span id="jumlahKarakter">0</span></p>
```

### `script.js`

```js
const namaInput = document.getElementById("namaInput");
const jumlahKarakter = document.getElementById("jumlahKarakter");

namaInput.addEventListener("input", function () {
  jumlahKarakter.textContent = namaInput.value.length;
});
```

![Hasil langkah 5](screenshots/step5.png)
![Hasil langkah 5 saat mengetik](screenshots/step5-1.png)

## Langkah 6: Validasi form pendaftaran

`novalidate` mematikan validasi bawaan browser, jadi pengecekan dilakukan sendiri lewat JavaScript. Saat form disubmit, `preventDefault()` menahan halaman agar tidak reload, lalu nama, email, dan usia dicek berurutan. Form baru direset kalau ketiganya lolos.

### `index.html`

```html
<form id="formPendaftaran" novalidate>
  <label for="nama">Nama lengkap</label>
  <input id="nama" name="nama" type="text">
  <label for="email">Email</label>
  <input id="email" name="email" type="email">
  <label for="usia">Usia</label>
  <input id="usia" name="usia" type="number" min="17" max="100">
  <button type="submit">Daftar</button>
</form>
<p id="pesanForm" aria-live="polite"></p>
```

### `script.js`

```js
const form = document.getElementById("formPendaftaran");
const pesanForm = document.getElementById("pesanForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const usiaInput = document.getElementById("usia").value;
  const usia = Number(usiaInput);
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nama === "") {
    pesanForm.textContent = "Nama wajib diisi.";
  } else if (!polaEmail.test(email)) {
    pesanForm.textContent = "Masukkan email yang valid.";
  } else if (usiaInput === "" || !Number.isInteger(usia) || usia < 17 || usia > 100) {
    pesanForm.textContent = "Usia harus berupa bilangan bulat 17–100.";
  } else {
    pesanForm.textContent = "Validasi berhasil. Form siap diproses.";
    form.reset();
  }
});
```

![Hasil langkah 6: nama kosong](screenshots/step6.png)
![Hasil langkah 6: email tidak valid](screenshots/step6-1.png)
![Hasil langkah 6: usia di bawah ketentuan](screenshots/step6-2.png)
![Hasil langkah 6: semua kosong](screenshots/step6-4.png)
![Hasil langkah 6: semua valid](screenshots/step6-3.png)


## Langkah 7: Daftar tugas sederhana (To-do List)

Tiap tugas dibuat dari elemen baru: `li` untuk barisnya, `span` untuk teks, dan `button` untuk menandai selesai. Setelah diisi, semuanya dimasukkan ke `<ul>` dengan `appendChild`. Tombol selesai memakai class `.selesai` untuk mencoret teks dan mengganti labelnya. Setelah menambah, input dikosongkan dan fokus dikembalikan ke sana.

### `index.html`

```html
<section>
  <h2>Daftar Tugas</h2>
  <label for="inputTugas">Tugas baru</label>
  <input id="inputTugas" type="text">
  <button id="tambahTugas" type="button">Tambah</button>
  <p id="pesanTugas" aria-live="polite"></p>
  <ul id="daftarTugas"></ul>
</section>
```

### `script.js`

```js
const inputTugas = document.getElementById("inputTugas");
const tambahTugas = document.getElementById("tambahTugas");
const daftarTugas = document.getElementById("daftarTugas");
const pesanTugas = document.getElementById("pesanTugas");

tambahTugas.addEventListener("click", function () {
  const teks = inputTugas.value.trim();

  if (teks === "") {
    pesanTugas.textContent = "Tulis tugas terlebih dahulu.";
    return;
  }

  const item = document.createElement("li");
  const label = document.createElement("span");
  const selesai = document.createElement("button");

  label.textContent = teks + " ";
  selesai.type = "button";
  selesai.textContent = "Tandai selesai";

  selesai.addEventListener("click", function () {
    item.classList.toggle("selesai");
    selesai.textContent = item.classList.contains("selesai")
      ? "Batalkan selesai"
      : "Tandai selesai";
  });

  item.append(label, selesai);
  daftarTugas.appendChild(item);

  inputTugas.value = "";
  pesanTugas.textContent = "Tugas ditambahkan.";
  inputTugas.focus();
});
```

### `style.css`

```css
.selesai span {
  text-decoration: line-through;
  color: #687386;
}

li {
  margin-bottom: 8px;
}
```

![Hasil langkah 7](screenshots/step7.png)
![Hasil langkah 7: tugas ditandai selesai](screenshots/step7-1.png)

## Mini Project: Form Pendaftaran Workshop

Mini project ada di [`workshop-registration/registration.html`](workshop-registration/registration.html), satu folder dengan `script.js` dan `style.css`. Isinya validasi nama, email, dan sesi yang dicek sambil mengetik, ringkasan pendaftaran, penghitung karakter, notifikasi sukses/error, dan tombol reset.

![Mini Project](screenshots/mini_project.png)
