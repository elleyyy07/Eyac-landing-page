
/* =================================
   IMAGE CAROUSEL
================================= */

// IMAGE ARRAY

let image = [
    "i1.png",
    "11.png",
    "14.png",
    "12.png",
    "13.png"
];

let currentSlide = 0;


// GET HTML ELEMENTS

let heroBackground = document.getElementById("hero-background");

let nextButton = document.getElementById("next-slide");

let prevButton = document.getElementById("prev-slide");

let slideNumber = document.getElementById("slide-number");

let progressFill = document.getElementById("progress-fill");


// INSERT IMAGES USING DOM

for (let i = 0; i < image.length; i++) {

    let newSlide = document.createElement("div");

    newSlide.classList.add("hero-slide");

    if (i == 0) {
        newSlide.classList.add("active");
    }

    newSlide.style.backgroundImage = "url('" + image[i] + "')";

    heroBackground.appendChild(newSlide);

}


// GET ALL SLIDES

let slides = document.querySelectorAll(".hero-slide");


// UPDATE SLIDE DISPLAY

let updateSlide = {

    handleEvent(event) {

        // REMOVE CURRENT ACTIVE SLIDE

        slides[currentSlide].classList.remove("active");


        // CHECK BUTTON DIRECTION

        if (event.currentTarget.id == "next-slide") {

            currentSlide++;

            if (currentSlide >= image.length) {
                currentSlide = 0;
            }

        }

        else if (event.currentTarget.id == "prev-slide") {

            currentSlide--;

            if (currentSlide < 0) {
                currentSlide = image.length - 1;
            }

        }


        // DISPLAY NEW SLIDE

        slides[currentSlide].classList.add("active");


        // UPDATE SLIDE NUMBER

        slideNumber.textContent = "0" + (currentSlide + 1);


        // UPDATE PROGRESS BAR

        progressFill.style.width =
            ((currentSlide + 1) / image.length * 100) + "%";

    }

};


// BUTTON EVENT LISTENERS

nextButton.addEventListener("click", updateSlide);

prevButton.addEventListener("click", updateSlide);


// INITIAL SLIDE INFORMATION

slideNumber.textContent = "01";

progressFill.style.width = (1 / image.length * 100) + "%";


/* =================================
   SKILLS LOADING BAR
================================= */

// GET SKILL ELEMENTS

let skillCards = document.querySelectorAll(".skill-card");

let skillBars = document.querySelectorAll(".skill-progress");


// INSERT SKILL PERCENTAGES

for (let i = 0; i < skillCards.length; i++) {

    let percentage = skillBars[i].getAttribute("data-progress");

    skillCards[i].style.setProperty(
        "--skill-level",
        percentage + "%"
    );

}
