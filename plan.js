const cjTrack = document.getElementById("cjTrack");
const cjPanels = document.querySelectorAll(".cj-panel");
const cjPrev = document.getElementById("cjPrev");
const cjNext = document.getElementById("cjNext");
const cjProgress = document.getElementById("cjProgress");
const cjCount = document.getElementById("cjCount");

let cjIndex = 0;

function cjUpdate() {
  const panel = cjPanels[cjIndex];

  cjTrack.scrollTo({
    left: panel.offsetLeft - cjTrack.offsetLeft,
    behavior: "smooth"
  });

  cjProgress.style.width =
    ((cjIndex + 1) / cjPanels.length * 100) + "%";

  cjCount.textContent = "0" + (cjIndex + 1) + " / 0" + cjPanels.length;
}

cjNext.addEventListener("click", () => {
  cjIndex = (cjIndex + 1) % cjPanels.length;
  cjUpdate();
});

cjPrev.addEventListener("click", () => {
  cjIndex = (cjIndex - 1 + cjPanels.length) % cjPanels.length;
  cjUpdate();
});

cjTrack.addEventListener("scroll", () => {
  let center = cjTrack.scrollLeft + cjTrack.clientWidth / 2;

  let closest = 0;
  let distance = Infinity;

  cjPanels.forEach((panel, index) => {
    const panelCenter = panel.offsetLeft + panel.offsetWidth / 2;
    const currentDistance = Math.abs(center - panelCenter);

    if (currentDistance < distance) {
      distance = currentDistance;
      closest = index;
    }
  });

  cjIndex = closest;
  cjProgress.style.width =
    ((cjIndex + 1) / cjPanels.length * 100) + "%";

  cjCount.textContent = "0" + (cjIndex + 1) + " / 0" + cjPanels.length;
});