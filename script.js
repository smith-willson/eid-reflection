document.addEventListener("DOMContentLoaded", () => {

    const reflections = [
        "Some people only need one call from you this Eid.",
        "The best sacrifice is sometimes your ego.",
        "Your parents are getting older while you are getting busier.",
        "Maybe someone is praying for the life you complain about.",
        "Eid becomes beautiful when others smile because of you.",
        "Kindness is never wasted.",
        "Some sacrifices are invisible: patience, forgiveness, and love.",
        "Your presence can be a gift for someone this Eid.",
        "Gratitude changes what feels missing into enough.",
        "A soft heart is stronger than a loud ego."
    ];

    const reflectBtn = document.getElementById("reflectBtn");
    const reflectionCard = document.getElementById("reflectionCard");
    const reflectionText = document.getElementById("reflectionText");

    let hasShown = false;

    // Show reflection only once
    reflectBtn.addEventListener("click", () => {

        if (hasShown) return;
        hasShown = true;

        const randomIndex = Math.floor(Math.random() * reflections.length);
        const selected = reflections[randomIndex];

        reflectionCard.classList.remove("hidden");
        typeWriter(selected);
        reflectBtn.style.display = "none";
    });

    // Typewriter effect
    function typeWriter(text) {

        reflectionText.innerHTML = "";
        let i = 0;

        const interval = setInterval(() => {

            reflectionText.innerHTML += text.charAt(i);
            i++;

            if (i >= text.length) {
                clearInterval(interval);
            }

        }, 30);
    }
});