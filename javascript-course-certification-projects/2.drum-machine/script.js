const drumPads = document.querySelectorAll(".drum-pad");
const display = document.getElementById("display");

const soundNames = {
"heater-1": "Heater 1",
"heater-2": "Heater 2",
"heater-3": "Heater 3",
"heater-4": "Heater 4",
"clap": "Clap",
"open-hh": "Open Hi-Hat",
"kick-n-hat": "Kick and Hat",
"kick": "Kick",
"closed-hh": "Closed Hi-Hat"
};

function playDrum(pad) {
const audio = pad.querySelector("audio");

audio.pause();
audio.currentTime = 0;

const playPromise = audio.play();

if (playPromise !== undefined) {
    playPromise.catch((error) => {
        console.error("Audio playback failed:", error);
    });
}

display.textContent = soundNames[pad.id];

pad.classList.add("active");

setTimeout(() => {
    pad.classList.remove("active");
}, 120);

}

// Handle mouse clicks.
drumPads.forEach((pad) => {
pad.addEventListener("click", () => {
playDrum(pad);
});
});

// Handle keyboard input.
document.addEventListener("keydown", (event) => {
if (event.repeat) {
return;
}

const key = event.key.toUpperCase();
const audio = document.getElementById(key);

if (!audio || !audio.classList.contains("clip")) {
    return;
}

playDrum(audio.parentElement);

});
