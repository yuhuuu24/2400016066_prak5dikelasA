let daftarKata = [
    "Setiap hari adalah kesempatan baru untuk bersinar.",
    "Jalani hidup dengan penuh cinta dan tawa.",
    "Keberanian adalah kunci untuk meraih impian.",
    "Syukuri setiap momen dalam hidupmu.",
    "Kedamaian dimulai dari dalam diri sendiri.",
    "Inspirasi datang dari hal-hal sederhana.",
    "Ketabahan akan membawamu melewati badai.",
    "Kebijaksanaan adalah hasil dari pengalaman.",
    "Kreativitas adalah kekuatan untuk menciptakan dunia baru.",
    "Persahabatan adalah harta yang tak ternilai."
];

function generate() {
    let indeks = Math.floor(Math.random() * daftarKata.length);
    document.getElementById("kata").innerHTML = daftarKata[indeks];
}