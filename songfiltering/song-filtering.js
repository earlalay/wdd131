// ChatGPT told me that this is the format to
// use for import
import {songs} from "./all-song-info.js";

function SongTemplate(song) {
    return `<a href="song-info.html?id=${song.id}">
                <article class="song">
                    <img class="album-img" src="${song.albumImg}" alt="${song.album} album cover">
                    <div class="song-info">
                        <p>
                            Song: ${song.title}
                        </p>
                        <p>
                            Artist: ${song.artist}
                        </p>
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
const songElements = songSection.querySelectorAll("a");

// I adapted this from a suggestion from ChatGPT
const filterTab = document.querySelector("#filter-tab");
const filterTabControl = document.querySelector("#filter-tab-control");

filterTabControl.addEventListener("click", () => {
    filterTab.classList.toggle("open");
});

// This part was provided by ChatGPT. I didn't know you could select
// by 'name'. Or using 'value' or 'checked'.
let activeFilters = [];
const checkboxes = document.querySelectorAll('input[name="content"]');

checkboxes.forEach(checkbox => {
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            activeFilters.push(checkbox.value);
        }
        else {
            activeFilters = activeFilters.filter(filter => filter !== checkbox.value);
        }
        updateSongResults();
    });
});

const searchForm = document.querySelector("#search-bar");
const searchInput = document.querySelector("#song-search");
let searchString = "";

// ChatGPT walked me through the differences of listening for input
// vs submit. The submit listener is there in case the user hits enter.
searchForm.addEventListener("input", () => {
    searchString = searchInput.value;
    updateSongResults();
})

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
})

// This went through iterations. I relied heavily on ChapGPT for this,
// and we went from just updating based on content filters to also 
// updating because of the search bar.
function updateSongResults() {

    songs.forEach((song, i) => {

        const shouldHide = searchDoesNotMatch(song, searchString) || filtersDoNotMatch(song, activeFilters);

        songElements[i].classList.toggle("hidden", shouldHide);
    });
}

// ChatGPT recommended I look into the .some function. I looked at a
// basic example, but I wasn't sure how to get to the point I needed
// to in the song information. It helped me the rest of the way.
function filtersDoNotMatch(song, activeFilters) {
    const shouldHide = activeFilters.some(filter => 
            song.content[filter] === 1
        );

    return shouldHide;
}

// I wrote most of this in a combination of js and pythong because
// I didn't know the syntax. ChatGPT helped bridge that gap.
function searchDoesNotMatch (song, searchString) {
    searchString = searchString.toLowerCase();
    
    const shouldHide = (
        searchString !== "" &&
        !song.title.toLowerCase().includes(searchString) &&
        !song.artist.toLowerCase().includes(searchString) &&
        !song.album.toLowerCase().includes(searchString) &&
        !song.genre.toLowerCase().includes(searchString)
    );

    return shouldHide;
}