document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".slider img");
    let currentIndex = 0;

    function getRandomPosition() {
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        const randomX = Math.random() * (viewportWidth - 200); // Subtract image width
        const randomY = Math.random() * (viewportHeight - 150); // Subtract image height

        return { x: randomX, y: randomY };
    }

    function slideImages() {
        images[currentIndex].classList.remove("active");

        currentIndex = (currentIndex + 1) % images.length;
        const newPosition = getRandomPosition();

        images[currentIndex].style.left = `${newPosition.x}px`;
        images[currentIndex].style.top = `${newPosition.y}px`;

        images[currentIndex].classList.add("active");
    }

    setInterval(slideImages, 3000); // Slide every 3 seconds
});
