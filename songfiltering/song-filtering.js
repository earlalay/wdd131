// ChatGPT told me that this is the format to
// use for import
import {songs} from "./all-song-info.js";

// I know how to link to a new html page. But I didn't know how to populate it with specific data.
// ChatGPT taught me about the basics of URL query parameters. The following block of code was provided by it.
const songList = document.querySelector("#song-results");

songs.forEach(song => {
    const li = document.createElement("li");
    const link = document.createElement("a");

    link.href = `song-info.html?id=${song.id}`;
    link.textContent = song.title;

    li.appendChild(link);
    songList.appendChild(li);
});