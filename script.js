
const audioFiles = {
    Clock: "Sounds/Clock.mp3",
    Insta: "Sounds/Insta.mp3",
    Knock: "Sounds/Knock.mp3",
    Like: "Sounds/Like.mp3",
    Whatsapp: "Sounds/Whatsapp.mp3"
};

const buttons = document.querySelectorAll(".sound-button");
const statusText = document.getElementById("statusText");

let activeAudio = null;
let activeButton = null;

function stopCurrentAudio() {
    if (activeAudio) {
        activeAudio.pause();
        activeAudio.currentTime = 0;
    }

    if (activeButton) {
        activeButton.classList.remove("playing");
    }

    activeAudio = null;
    activeButton = null;
}

buttons.forEach((button) => {
    button.addEventListener("click", async () => {
        const soundName = button.dataset.sound;
        const filePath = audioFiles[soundName];

        // CLOCK: ON / OFF + LOOP
        if (soundName === "Clock") {

            // Dacă Clock este deja activ, îl oprim
            if (activeButton === button && activeAudio && !activeAudio.paused) {
                stopCurrentAudio();
                statusText.textContent = "Clock dezactivat";
                return;
            }

            // Oprim orice alt sunet
            stopCurrentAudio();

            const audio = new Audio(filePath);
            audio.loop = true;

            activeAudio = audio;
            activeButton = button;

            button.classList.add("playing");
            statusText.textContent = "Clock activat - LOOP";

            audio.addEventListener("error", () => {
                if (activeAudio === audio) {
                    stopCurrentAudio();
                    statusText.textContent = "Eroare la redarea Clock";
                }
            });

            try {
                await audio.play();
            } catch (error) {
                if (activeAudio === audio) {
                    stopCurrentAudio();
                }
                statusText.textContent = "Nu s-a putut reda Clock";
                console.error(error);
            }

            return;
        }

        // CELELALTE SUNETE: redare normală, o singură dată
        stopCurrentAudio();

        const audio = new Audio(filePath);

        activeAudio = audio;
        activeButton = button;

        button.classList.add("playing");
        statusText.textContent = `Se redă: ${soundName}`;

        audio.addEventListener("ended", () => {
            if (activeAudio === audio) {
                stopCurrentAudio();
                statusText.textContent = "Pregătit";
            }
        });

        audio.addEventListener("error", () => {
            if (activeAudio === audio) {
                stopCurrentAudio();
            }
            statusText.textContent = `Eroare: ${soundName}`;
        });

        try {
            await audio.play();
        } catch (error) {
            if (activeAudio === audio) {
                stopCurrentAudio();
            }
            statusText.textContent = `Nu s-a putut reda ${soundName}`;
            console.error(error);
        }
    });
});
