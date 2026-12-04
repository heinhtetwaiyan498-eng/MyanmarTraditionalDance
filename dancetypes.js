const danceTrack = document.getElementById("danceTrack");
        const danceNext = document.getElementById("danceNext");
        const dancePrev = document.getElementById("dancePrev");

        let danceBusy = false;

        const danceDuration = 750;

        function danceCards() {
            return [...danceTrack.querySelectorAll(".dance-card")];
        }

        function updateDanceCards() {

            const cards = danceCards();

            cards.forEach((card, index) => {

                card.classList.remove(
                    "is-large",
                    "is-medium",
                    "is-small",
                    "is-hidden"
                );

                if (index === 0) {
                    card.classList.add("is-large");
                }

                else if (index === 1) {
                    card.classList.add("is-medium");
                }

                else if (index === 2) {
                    card.classList.add("is-small");
                }

                else {
                    card.classList.add("is-hidden");
                }

            });
        }

        function danceStep() {

            const card = danceCards()[0];

            const style = getComputedStyle(danceTrack);

            const gap = parseFloat(style.columnGap);

            return card.getBoundingClientRect().width +
                (Number.isNaN(gap) ? 0 : gap);
        }

        function danceLock(value) {
            danceBusy = value;
            danceNext.disabled = value;
            dancePrev.disabled = value;
        }

        function danceNextSlide() {

            if (danceBusy) return;

            const cards = danceCards();

            if (cards.length < 3) return;

            danceLock(true);

            const first = cards[0];

            first.classList.remove("is-large");
            first.classList.add("is-hidden");

            cards[1].classList.replace("is-medium", "is-large");
            cards[2].classList.replace("is-small", "is-medium");

            if (cards[3]) {
                cards[3].classList.remove("is-hidden");
                cards[3].classList.add("is-small");
            }

            danceTrack.style.transform =
                "translateX(-" + danceStep() + "px)";

            finishDanceAnimation(() => {

                danceTrack.style.transition = "none";

                danceTrack.appendChild(first);

                danceTrack.style.transform = "translateX(0)";

                updateDanceCards();

                danceTrack.offsetHeight;

                danceTrack.style.transition = "";

                danceLock(false);

            });
        }
        function dancePrevSlide() {

            if (danceBusy) return;

            const cards = danceCards();

            if (cards.length < 3) return;

            danceLock(true);

            const last = cards[cards.length - 1];

            danceTrack.style.transition = "none";

            last.className = "dance-card is-hidden";

            danceTrack.prepend(last);

            danceTrack.style.transform =
                "translateX(-" + danceStep() + "px)";

            danceTrack.offsetHeight;

            danceTrack.style.transition = "";

            updateDanceCards();

            danceTrack.style.transform = "translateX(0)";

            finishDanceAnimation(() => {

                danceTrack.style.transition = "";

                danceTrack.style.transform = "translateX(0)";

                updateDanceCards();

                danceLock(false);

            });
        }

        (function (){
            const backCard = document.querySelector(
            ".history-back-card"
        );

        let dragging = false;

        let startX = 0;
        let startY = 0;

        let moveX = 0;
        let moveY = 0;

        backCard.addEventListener("pointerdown", (e) => {

            dragging = true;

            startX = e.clientX - moveX;
            startY = e.clientY - moveY;

            backCard.setPointerCapture(e.pointerId);

        });

        backCard.addEventListener("pointermove", function (e) {

            if (!dragging) return;

            moveX = e.clientX - startX;
            moveY = e.clientY - startY;

            backCard.style.transform =
                "translate3d(" + moveX + "px, " + moveY + "px, 0) rotate(-3deg)";

        });

        backCard.addEventListener("pointerup", () => {

            dragging = false;

        });

        backCard.addEventListener("pointercancel", () => {

            dragging = false;

        });
        })();
        

        function finishDanceAnimation(callback) {

            let completed = false;

            function finish() {

                if (completed) return;

                completed = true;

                danceTrack.removeEventListener(
                    "transitionend",
                    handleEnd
                );

                clearTimeout(fallback);

                callback();
            }

            function handleEnd(e) {

                if (
                    e.target === danceTrack &&
                    e.propertyName === "transform"
                ) {
                    finish();
                }
            }

            danceTrack.addEventListener(
                "transitionend",
                handleEnd
            );

            const fallback = setTimeout(finish, danceDuration + 150);
        }

        danceNext.addEventListener("click", danceNextSlide);
        dancePrev.addEventListener("click", dancePrevSlide);

        updateDanceCards();

           
(function () {

    const slider = document.querySelector(".mmc-dance-slider");

    if (!slider || slider.dataset.initialized) return;

    slider.dataset.initialized = "true";

    const viewport = slider.querySelector(".mmc-slider-viewport");
    const track = slider.querySelector(".mmc-slider-track");

    const nextBtn = slider.querySelector(".mmc-slider-next");
    const prevBtn = slider.querySelector(".mmc-slider-prev");

    const originalCards = Array.from(
        track.querySelectorAll(".mmc-dance-card")
    );

    const total = originalCards.length;

    if (total < 2) return;

    const before = document.createDocumentFragment();
    const after = document.createDocumentFragment();

    for (let i = 0; i < 2; i++) {

        originalCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.classList.add("mmc-clone");
            before.appendChild(clone);
        });

        originalCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.classList.add("mmc-clone");
            after.appendChild(clone);
        });

    }

    track.prepend(before);
    track.append(after);

    const cards = Array.from(
        track.querySelectorAll(".mmc-dance-card")
    );

    let index = total * 2;

    let isDragging = false;
    let startX = 0;
    let currentX = 0;
    let startPosition = 0;
    let currentPosition = 0;
    let isMoving = false;

    function getStep() {

        const card = cards[0];

        const gap = parseFloat(
            getComputedStyle(track).gap
        ) || 0;

        return card.getBoundingClientRect().width + gap;
    }

    function setPosition(animate = true) {

        const step = getStep();

        track.style.transition = animate
            ? "transform .55s cubic-bezier(.22,.61,.36,1)"
            : "none";

        currentPosition = -(index * step);

        track.style.transform =
            "translate3d(" + currentPosition + "px,0,0)";

    }

    // NEXT
    function next() {

        if (isDragging || isMoving) return;

        isMoving = true;
        index++;

        setPosition(true);
    }

    // PREVIOUS
    function previous() {

        if (isDragging || isMoving) return;

        isMoving = true;
        index--;

        setPosition(true);
    }

    nextBtn.addEventListener("click", next);
    prevBtn.addEventListener("click", previous);


    // INFINITE RESET
    track.addEventListener("transitionend", function (e) {

        if (e.propertyName !== "transform") return;

        if (index >= total * 3) {

            index -= total;

            setPosition(false);
        }

        else if (index < total) {

            index += total;

            setPosition(false);
        }

        isMoving = false;

    });


    // DRAG START
    viewport.addEventListener("pointerdown", function (e) {

        if (e.target.closest("button, a")) return;

        if (isMoving) return;

        isDragging = true;

        startX = e.clientX;
        currentX = startX;

        startPosition = currentPosition;

        track.style.transition = "none";

        viewport.classList.add("mmc-dragging");

        viewport.setPointerCapture(e.pointerId);

    });


    // DRAG MOVE
    viewport.addEventListener("pointermove", function (e) {

        if (!isDragging) return;

        currentX = e.clientX;

        const distance = currentX - startX;

        currentPosition = startPosition + distance;

        track.style.transform =
            "translate3d(" + currentPosition + "px,0,0)";

    });


    // DRAG END
    function endDrag() {

        if (!isDragging) return;

        isDragging = false;

        viewport.classList.remove("mmc-dragging");

        const distance = currentX - startX;
        const threshold = getStep() * 0.18;

        if (distance < -threshold) {
            index++;
        }

        else if (distance > threshold) {
            index--;
        }

        setPosition(true);

        isMoving = true;

    }

    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);


    // RESIZE
    window.addEventListener("resize", function () {

        if (isDragging) return;

        setPosition(false);

    });


    // INITIALIZE
    setPosition(false);

})();

const navbar = document.querySelector(".navbar");
        const menuBtn = document.querySelector(".menu-btn");
        const navLinks = document.querySelector(".nav-links");

        window.addEventListener("scroll", () => {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
        });

        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("open");

            const icon = menuBtn.querySelector("i");

            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");

                menuBtn.querySelector("i").classList.add("fa-bars");
                menuBtn.querySelector("i").classList.remove("fa-xmark");
            });
        });


        /* =========================
           INFINITE GALLERY
        ========================= */

        const track = document.querySelector(".gallery-track");
        const galleryCards = [...track.children];

        const prevBtn = document.querySelector(".gallery-arrow.prev");
        const nextBtn = document.querySelector(".gallery-arrow.next");

        const dots = [...document.querySelectorAll(".page-dot")];

        let isDragging = false;
        let startX = 0;
        let startScroll = 0;

        let autoScroll;
        let isHovering = false;


        /* Clone Cards */

        galleryCards.forEach(card => {
            const clone = card.cloneNode(true);

            clone.classList.add("cloned");

            track.appendChild(clone);
        });


        /* Get Original Gallery Width */

        let originalWidth = 0;

        function calculateGalleryWidth() {
            const cards = [...track.children];

            originalWidth = cards
                .slice(0, galleryCards.length)
                .reduce((total, card) => {
                    return total + card.getBoundingClientRect().width;
                }, 0);

            originalWidth +=
                parseFloat(getComputedStyle(track).gap) *
                galleryCards.length;
        }

        calculateGalleryWidth();

        window.addEventListener("resize", () => {
            calculateGalleryWidth();
        });


        /* Infinite Position */

        function checkInfinitePosition() {

            if (originalWidth <= 0) return;

            if (track.scrollLeft >= originalWidth) {
                track.scrollLeft -= originalWidth;
            }

            if (track.scrollLeft < 0) {
                track.scrollLeft += originalWidth;
            }

        }


        /* Move Gallery */

        function moveGallery(direction) {

            const card = track.querySelector(".gallery-card");

            const gap = parseFloat(
                getComputedStyle(track).gap
            );

            const amount = card.offsetWidth + gap;

            track.scrollBy({
                left: direction * amount,
                behavior: "smooth"
            });

        }


        /* Arrow Controls */

        nextBtn.addEventListener("click", () => {
            moveGallery(1);
        });

        prevBtn.addEventListener("click", () => {
            moveGallery(-1);
        });


        /* =========================
           DRAG & SWIPE
        ========================= */

        track.addEventListener("pointerdown", event => {

            isDragging = true;

            startX = event.clientX;
            startScroll = track.scrollLeft;

            track.classList.add("dragging");

            stopAutoScroll();

            track.setPointerCapture(event.pointerId);

        });


        track.addEventListener("pointermove", event => {

            if (!isDragging) return;

            const distance = event.clientX - startX;

            track.scrollLeft = startScroll - distance;

        });


        function endDragging() {

            if (!isDragging) return;

            isDragging = false;

            track.classList.remove("dragging");

            startAutoScroll();

        }





     