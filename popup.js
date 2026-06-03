document.getElementById("animeCursor").onclick = () => {

    chrome.storage.sync.set({
        cursor: "themes/anime/anime.ani"
    });

};

document.getElementById("gamingCursor").onclick = () => {

    chrome.storage.sync.set({
        cursor: "themes/gaming/gaming.cur"
    });

};

document.getElementById("normalCursor").onclick = () => {

    chrome.storage.sync.set({
        cursor: ""
    });

};