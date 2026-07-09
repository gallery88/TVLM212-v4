// ==========================
// TV Lorong Misterius 212 v4
// app.js
// ==========================

const PLAYLIST_URL = "https://iptv-org.github.io/iptv/languages/ind.m3u";

const status = document.getElementById("status");

async function loadPlaylist(){

    status.innerHTML = "Menghubungi Pastebin...";

    try{

        const response = await fetch(PLAYLIST_URL);

        if(!response.ok){
            throw new Error("HTTP Error");
        }

        const text = await response.text();

        status.innerHTML =
            "Playlist berhasil dimuat (" +
            text.length +
            " karakter)";

        console.log(text);

    }catch(err){

        console.error(err);

        status.innerHTML =
            "Gagal mengambil playlist.";

    }

}

loadPlaylist();
