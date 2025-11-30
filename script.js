document.addEventListener("DOMContentLoaded", () => {
    const section = document.getElementById("explpartners");
    const plane = document.querySelector(".plane-animation");
    const clouds = document.querySelector(".clouds-animation");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                // User sees the section: Add class to START animation
                if (plane) plane.classList.add("fly-active");
                if (clouds) clouds.classList.add("float-active");
            }
            else {
                if (plane) plane.classList.remove("fly-active");
                if (clouds) clouds.classList.remove("float-active");
            }
        });
    }, { threshold: 0.1 });

    if (section) {
        observer.observe(section);
    }
});