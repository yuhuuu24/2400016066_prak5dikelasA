let angkaRahasia = Math.floor(Math.random() * 20) + 1;
let percobaan = 0;

function tebak() {
    let tebakan = document.getElementById("tebakan").value;
    percobaan++;

    if (tebakan == angkaRahasia) {
        document.getElementById("pesan").innerHTML = "Benar! Anda menebak dalam " + percobaan + " percobaan.";
    } else {
        document.getElementById("pesan").innerHTML = "Salah, coba lagi!";
    }
}

document.querySelector('.mulai-lagi').addEventListener('click', function() {
    angkaRahasia = Math.floor(Math.random() * 20) + 1;
    percobaan = 0;
    document.getElementById("pesan").innerHTML = "";
    document.getElementById("tebakan").value = "";
});