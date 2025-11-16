const text = document.getElementById("text");
const used = document.getElementById("used");
const left = document.getElementById("left");

const limit = 50;

text.addEventListener("input", () => {
    let value = text.value;

    if (value.length > limit) {
        value = value.slice(0, limit);
        text.value = value;
    }

    const count = value.length;
    used.textContent = count;
    left.textContent = limit - count;
});
