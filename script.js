document.addEventListener("DOMContentLoaded", function() {
    // Particles configuration
    particlesJS("particles-js", {
        "particles": {
            "number": {
                "value": 50,
                "density": { "enable": true, "value_area": 800 }
            },
            "color": { "value": ["#ff4d6d", "#ff8fa3", "#ffffff"] },
            "shape": {
                "type": "circle",
            },
            "opacity": {
                "value": 0.6,
                "random": true,
                "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false }
            },
            "size": {
                "value": 4,
                "random": true,
                "anim": { "enable": true, "speed": 2, "size_min": 0.1, "sync": false }
            },
            "line_linked": { "enable": false },
            "move": {
                "enable": true,
                "speed": 1.5,
                "direction": "top",
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": { "enable": true, "mode": "bubble" },
                "onclick": { "enable": true, "mode": "repulse" },
                "resize": true
            },
            "modes": {
                "bubble": { "distance": 200, "size": 6, "duration": 2, "opacity": 1, "speed": 3 },
                "repulse": { "distance": 200, "duration": 0.4 }
            }
        },
        "retina_detect": true
    });

    // Modal Logic
    const giftBtn = document.getElementById("gift-btn");
    const modal = document.getElementById("message-modal");
    const closeBtn = document.querySelector(".close-btn");

    giftBtn.addEventListener("click", () => {
        modal.classList.remove("hidden");
    });

    closeBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
        }
    });
});
