//is important for making the letters appear in the box when typed
const display = document.getElementById("display");

function appendToDisplay(character) {
    display.value += character;
}
//detects your keyboard
document.addEventListener("keydown", function(event) {
    display.value += event.key;
});
//makes it so that other keys won't be detected
document.addEventListener("keydown", function(event) {
    if (event.key.length === 1) {
        display.value += event.key;
    }
});
//makes it so that backspace will delete
document.addEventListener("keydown", function(event) {

    if (event.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    else if (event.key.length === 1) {
        display.value += event.key;
    }

});