

const teachModal = document.getElementById(
  "thutaTeachModal"
);

const teachModalName = document.getElementById(
  "thutaTeachModalName"
);

const teachModalRole = document.getElementById(
  "thutaTeachModalRole"
);

const teachModalDescription = document.getElementById(
  "thutaTeachModalDescription"
);

const teachModalClose = document.querySelector(
  ".thuta-teach-modal-close"
);

const teachModalOk = document.querySelector(
  ".thuta-teach-modal-ok"
);


function openTeachModal(button) {

  const name = button.dataset.teacher;
  const role = button.dataset.role;
  const description = button.dataset.description;

  teachModalName.textContent = name;
  teachModalRole.textContent = role;
  teachModalDescription.textContent = description;

  teachModal.classList.add("active");

  document.body.style.overflow = "hidden";

}


function closeTeachModal() {

  teachModal.classList.remove("active");

  document.body.style.overflow = "";

}


document.querySelectorAll(
  ".thuta-teach-profile-btn"
).forEach(button => {

  button.addEventListener("click", () => {
    openTeachModal(button);
  });

});


teachModalClose.addEventListener(
  "click",
  closeTeachModal
);

teachModalOk.addEventListener(
  "click",
  closeTeachModal
);


teachModal.addEventListener("click", event => {

  if (event.target === teachModal) {
    closeTeachModal();
  }

});


document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeTeachModal();
  }

});


/* 2. SCROLL REVEAL */

const teachRevealElements = document.querySelectorAll(
  ".thuta-teach-subject-card, " +
  ".thuta-teach-teacher-card, " +
  ".thuta-teach-activity-card, " +
  ".thuta-teach-section-heading"
);


teachRevealElements.forEach((element, index) => {

  element.classList.add("teach-reveal");

  element.style.transitionDelay =
    (index % 4) * 80 + "ms";

});


const teachObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add(
          "teach-visible"
        );

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  }
);


teachRevealElements.forEach(element => {
  teachObserver.observe(element);
});


/* 3. MOBILE HORIZONTAL SWIPE */

const teachHorizontalSections = document.querySelectorAll(
  ".thuta-teach-subject-grid, " +
  ".thuta-teach-teacher-grid"
);


teachHorizontalSections.forEach(section => {

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  section.addEventListener("pointerdown", event => {

    if (event.pointerType === "touch") return;

    isDown = true;

    startX = event.clientX;
    scrollLeft = section.scrollLeft;

    section.style.cursor = "grabbing";

    section.setPointerCapture(event.pointerId);

  });


  section.addEventListener("pointermove", event => {

    if (!isDown) return;

    const distance = event.clientX - startX;

    section.scrollLeft =
      scrollLeft - distance;

  });


  function stopSwipe() {

    isDown = false;
    section.style.cursor = "";

  }


  section.addEventListener("pointerup", stopSwipe);
  section.addEventListener("pointercancel", stopSwipe);
  section.addEventListener("lostpointercapture", stopSwipe);

});


document.querySelectorAll(
  ".thuta-teach-page img"
).forEach(image => {

  image.addEventListener("dragstart", event => {
    event.preventDefault();
  });

});


document.querySelectorAll(
  ".thuta-teach-subject-card"
).forEach(card => {

  card.addEventListener("click", () => {

    const title = card.querySelector("h3");

    const target = document.querySelector(
      ".thuta-teach-activities"
    );

    if (title && target) {

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});




document.querySelectorAll(
  ".thuta-teach-profile-btn, " +
  ".thuta-teach-profile-btn"
).forEach(button => {

  button.addEventListener("pointerdown", () => {

    button.style.transform = "scale(.96)";

  });

  button.addEventListener("pointerup", () => {

    button.style.transform = "";

  });

  button.addEventListener("pointerleave", () => {

    button.style.transform = "";

  });

});

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".instructor-card");

    cards.forEach(card => {

        const frontButton = card.querySelector(".card-front .flip-btn");
        const backButton = card.querySelector(".card-back .flip-btn");

        // Flip to back
        frontButton.addEventListener("click", () => {

            cards.forEach(otherCard => {
                otherCard.classList.remove("flipped");
            });

            card.classList.add("flipped");

        });

        // Flip to front
        backButton.addEventListener("click", () => {

            card.classList.remove("flipped");

        });

    });

});