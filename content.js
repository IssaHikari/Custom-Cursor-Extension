function applyCursor(path) {

    if (!path) {
        document.body.style.cursor = "default";
        return;
    }

    const url = chrome.runtime.getURL(path);

    document.body.style.cursor =
        `url("${url}") 0 0, auto`;
}

chrome.storage.sync.get("cursor", (data) => {

    applyCursor(data.cursor);

});

chrome.storage.onChanged.addListener((changes) => {

    if (changes.cursor) {

        applyCursor(changes.cursor.newValue);

    }

});