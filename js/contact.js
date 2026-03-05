// js/contact.js
(function() {
    'use strict';

    window.initContact = function() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            // Remove any existing listener to avoid duplicates
            const newForm = contactForm.cloneNode(true);
            contactForm.parentNode.replaceChild(newForm, contactForm);
            newForm.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('📬 Thanks for your message! (Demo mode — you can reach me directly at webdevosama@gmail.com)');
            });
        }

        // Email copy functionality
        const copyButton = document.querySelector('.copy-email');
        if (copyButton) {
            const newButton = copyButton.cloneNode(true);
            copyButton.parentNode.replaceChild(newButton, copyButton);
            newButton.addEventListener('click', function() {
                navigator.clipboard?.writeText('webdevosama@gmail.com');
                alert('Email copied!');
            });
        }
    };
})();