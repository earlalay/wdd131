// ChatGPT told me that this is the format to
// use for import
import {songs} from "./all-song-info.js";


// const title = document.querySelector("#song-title");
// const artist = document.querySelector("#song-artist");
// const album = document.querySelector("#song-album");
// const genre = document.querySelector("#song-genre");

function SongTemplate(song) {
    return `<a href="song-info.html?id=${song.id}">
                <article class="song">
                    <img class="album-img" src="${song.albumImg}" alt="${song.album} album cover">
                    <div class="song-info-1">
                        <p>
                            Song: ${song.title}
                        </p>
                        <p>
                            Artist: ${song.artist}
                        </p>
                    </div>
                    <div class="song-info-2">
                        <p>
                            Album: ${song.album}
                        </p>
                        <p>
                            Genre: ${song.genre}
                        </p>
                    </div>
                </article>
            </a>
        `;
}

const songHTML = songs.map(SongTemplate);
const songSection = document.querySelector("#songs");
songSection.innerHTML = songHTML.join('');


// I adapted this from a suggestion from ChatGPT
const filterTab = document.querySelector("#filter-tab");
const filterTabControl = document.querySelector("#filter-tab-control");

filterTabControl.addEventListener("click", () => {
    filterTab.classList.toggle("open");
});