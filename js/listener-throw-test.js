window.addEventListener("load", () => {
    const outputEl = document.createElement("output");
    outputEl.innerText = "The results should appear within a second...";
    outputEl.ariaBusy = true;
    document.body.appendChild(outputEl);

    let allUpdatesProcessed = false;
    let numUpdatesProcessed = 0;

    const badTimeoutId = setTimeout(() => {
        outputEl.innerText = `BAD: timeout, processed only ${numUpdatesProcessed} updates, not all of them`;
        outputEl.ariaBusy = false;
    }, 250);
    function printGood() {
        outputEl.innerText = `GOOD, all ${numUpdatesProcessed} updates processed and promise resolved`;
        outputEl.ariaBusy = false;
    }

    const promise = window.webxdc.setUpdateListener((update) => {
        numUpdatesProcessed++;
        if (update.serial === update.max_serial) {
            allUpdatesProcessed = true;
        }

        throw new Error("dummy error");
    });
    promise.then(() => {
        if (!allUpdatesProcessed) {
            // Bad
            return;
        }
        clearTimeout(badTimeoutId);
        printGood();
    });
});
