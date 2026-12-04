
function createAboutSlider(options) {

  const viewport = document.querySelector(options.viewport);
  const track = document.querySelector(options.track);

  if (!viewport || !track) return;

  const nextBtn = options.next
    ? document.querySelector(options.next)
    : null;

  const prevBtn = options.prev
    ? document.querySelector(options.prev)
    : null;

  const progress = options.progress
    ? document.querySelector(options.progress)
    : null;

  const originals = Array.from(track.children);

  if (!originals.length) return;

  const total = originals.length;

  originals.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  let index = 0;
  let step = 0;
  let timer = null;
  let isDragging = false;
  let startX = 0;
  let startPosition = 0;
  let currentPosition = 0;
  let auto = options.auto !== false;

  const speed = options.speed || 650;
  const interval = options.interval || 3500;


  function calculate() {

    const card = originals[0];

    const gap = parseFloat(
      getComputedStyle(track).gap
    ) || 0;

    step = card.getBoundingClientRect().width + gap;

    update(false);

  }


  function update(animate = true) {

    currentPosition = -(index * step);

    track.style.transition = animate
      ? "transform " + speed + "ms cubic-bezier(.22,.75,.25,1)"
      : "none";

    track.style.transform =
      "translate3d(" + currentPosition + "px,0,0)";

    if (progress) {

      const percentage =
        ((index % total) + 1) / total * 100;

      progress.style.width = percentage + "%";

    }

  }


  function next() {

    if (isDragging) return;

    index++;

    update(true);

  }


  function previous() {

    if (isDragging) return;

    if (index <= 0) {

      index = total;

      update(false);

      track.offsetHeight;

    }

    index--;

    update(true);

  }


  track.addEventListener("transitionend", event => {

    if (event.target !== track) return;

    if (index >= total) {

      index = 0;

      update(false);

    }

  });


  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      next();
      restart();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      previous();
      restart();
    });
  }



  function start() {

    if (!auto || timer) return;

    timer = setInterval(next, interval);

  }


  function stop() {

    clearInterval(timer);
    timer = null;

  }


  function restart() {

    stop();
    start();

  }


  viewport.addEventListener("mouseenter", stop);

  viewport.addEventListener("mouseleave", start);



  viewport.addEventListener("pointerdown", event => {

    if (event.target.closest("button, a")) return;

    isDragging = true;

    startX = event.clientX;
    startPosition = currentPosition;

    stop();

    viewport.classList.add("is-dragging");

    viewport.setPointerCapture(event.pointerId);

    track.style.transition = "none";

  });


  viewport.addEventListener("pointermove", event => {

    if (!isDragging) return;

    const distance = event.clientX - startX;

    currentPosition = startPosition + distance;

    track.style.transform =
      "translate3d(" + currentPosition + "px,0,0)";

  });


  function finishDrag() {

    if (!isDragging) return;

    const distance = currentPosition - startPosition;

    isDragging = false;

    viewport.classList.remove("is-dragging");

    if (Math.abs(distance) > step * 0.18) {

      if (distance < 0) {
        index++;
      } else {
        if (index <= 0) {
          index = total;
        }
        index--;
      }

    }

    update(true);
    restart();

  }


  viewport.addEventListener("pointerup", finishDrag);
  viewport.addEventListener("pointercancel", finishDrag);
  viewport.addEventListener("lostpointercapture", finishDrag);



const observer = new ResizeObserver(() => {
    calculate();
  });

  observer.observe(viewport);


  calculate();
  start();


  return {
    next,
    previous,
    stop,
    start
  };

}


const aboutEventSlider = createAboutSlider({

  viewport: ".thuta-about-event-viewport",

  track: ".thuta-about-event-track",

  next: ".thuta-about-event-next",

  auto: true,

  interval: 4000,

  speed: 650

});




const aboutRevealElements = document.querySelectorAll(

  ".thuta-about-events, " +
  ".thuta-about-category-card, " +
  ".thuta-about-purpose-card, " +
  ".thuta-about-purpose-inner, " +
  ".thuta-about-value-card"

);


aboutRevealElements.forEach((element, index) => {

  element.classList.add("ab-reveal");

  element.style.transitionDelay =
    ((index % 4) * 80) + "ms";

});


const aboutRevealObserver = new IntersectionObserver(

  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("ab-show");

        observer.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.12
  }

);


aboutRevealElements.forEach(element => {

  aboutRevealObserver.observe(element);

});




const aboutCounters = document.querySelectorAll(
  ".thuta-about-counter"
);


const aboutCounterObserver = new IntersectionObserver(

  entries => {

    entries.forEach(entry => {

      if (!entry.isIntersecting) return;

      const counter = entry.target;

      const target = Number(counter.dataset.target);

      const duration = 1800;

      const startTime = performance.now();


      function animateCounter(currentTime) {

        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const eased = 1 - Math.pow(1 - progress, 4);

        const value = Math.floor(target * eased);

        counter.textContent = value.toLocaleString() + "+";

        if (progress < 1) {

          requestAnimationFrame(animateCounter);

        } else {

          counter.textContent = target.toLocaleString() + "+";

        }

      }


      requestAnimationFrame(animateCounter);

      aboutCounterObserver.unobserve(counter);

    });

  },

  {
    threshold: 0.5
  }

);


aboutCounters.forEach(counter => {

  aboutCounterObserver.observe(counter);

});



document.querySelectorAll(
  ".thuta-about-page img"
).forEach(img => {

  img.addEventListener("dragstart", event => {

    event.preventDefault();

  });

});



document.querySelectorAll(
  ".thuta-about-category-info button"
).forEach(button => {

  button.addEventListener("click", () => {

    const card = button.closest(
      ".thuta-about-category-card"
    );

    const title = card.querySelector("h3").textContent;

    const purpose = document.querySelector(
      ".thuta-about-purpose-card"
    );

    purpose.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  });

});



document.querySelectorAll(
  '.thuta-about-page a[href^="#"]'
).forEach(link => {

link.addEventListener("click", event => {

    const target = document.querySelector(
      link.getAttribute("href")
    );

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});



document.addEventListener("visibilitychange", () => {

  if (document.hidden) {

    aboutEventSlider?.stop();
    aboutCategorySlider?.stop();

  } else {

    aboutEventSlider?.start();
    aboutCategorySlider?.start();

  }

});