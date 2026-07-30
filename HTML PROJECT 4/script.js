const car = document.getElementById("car");
const scene = document.querySelector(".scene");

let x = -560;      // Starting position off-screen to the left
const speed = 4;   // Movement speed

function moveCar() {
    const sceneWidth = scene.getBoundingClientRect().width;

    x += speed;

    // Reset to the left when the car leaves the scene container
    if (x > sceneWidth) {
        x = -car.offsetWidth;
    }

    car.style.left = x + "px";

    requestAnimationFrame(moveCar);
}

// Start the animation
moveCar();