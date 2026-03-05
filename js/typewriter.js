// js/typewriter.js
(function() {
    'use strict';

    window.initTypewriter = function() {
        const WORDS = [
            "AI Systems",
            "Scalable APIs",
            "ML Pipelines",
            "Intelligent Agents",
        ];
        const TYPING_SPEED = 100;
        const DELETING_SPEED = 50;
        const PAUSE_BEFORE_DELETE = 1500;
        const PAUSE_BEFORE_NEXT = 300;

        const element = document.getElementById("typewriter");
        if (!element) return;

        let currentWordIndex = 0;
        let currentCharIndex = 0;
        let isDeleting = false;
        let timeoutId = null;

        function typeEffect() {
            const fullText = WORDS[currentWordIndex];

            if (isDeleting) {
                currentCharIndex--;
                element.textContent = fullText.substring(0, currentCharIndex);
            } else {
                currentCharIndex++;
                element.textContent = fullText.substring(0, currentCharIndex);
            }

            if (!isDeleting && currentCharIndex === fullText.length) {
                isDeleting = true;
                timeoutId = setTimeout(typeEffect, PAUSE_BEFORE_DELETE);
            } else if (isDeleting && currentCharIndex === 0) {
                isDeleting = false;
                currentWordIndex = (currentWordIndex + 1) % WORDS.length;
                timeoutId = setTimeout(typeEffect, PAUSE_BEFORE_NEXT);
            } else {
                const speed = isDeleting ? DELETING_SPEED : TYPING_SPEED;
                timeoutId = setTimeout(typeEffect, speed);
            }
        }

        typeEffect();

        window.addEventListener("beforeunload", function() {
            if (timeoutId) clearTimeout(timeoutId);
        });
    };
})();