document.addEventListener('DOMContentLoaded', function () {
    // Select the hamburger button and the navigation links list
    var navToggle = document.querySelector('.nav-toggle');
    var navLinks = document.querySelector('.nav-links');

    // Toggle the mobile menu open or closed on hamburger click
    navToggle.addEventListener('click', function () {
        navLinks.classList.toggle('active');
    });
        // Select all navigation links
    var links = document.querySelectorAll('.nav-links a');
    // Close the mobile menu when any nav link is clicked
    links.forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('active');
        });
    });
});