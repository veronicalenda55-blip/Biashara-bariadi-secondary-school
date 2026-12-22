const drawerBtn = document.getElementById("drawerBtn");
const mainNav = document.getElementById("mainNav");
const readMeter = document.getElementById("readMeter");
const archivePanel = document.getElementById("archivePanel");
const chips = [...document.querySelectorAll(".chip")];

if (drawerBtn && mainNav) {
  drawerBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    drawerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mainNav.classList.remove("open");
      drawerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

const views = {
  summary: `
    <table class="classic-table">
      <thead>
        <tr><th>Metric</th><th>2021 Reference</th><th>Source Status</th></tr>
      </thead>
      <tbody>
        <tr><td>Centre Identifier</td><td>S2956 (Biashara Bariadi)</td><td>Confirmed in CSEE 2021 index</td></tr>
        <tr><td>Candidate Volume</td><td>292 (152 Female / 140 Male)</td><td>Historical CSEE band record</td></tr>
        <tr><td>Division I Benchmark</td><td>31 candidates</td><td>Best recorded Div I year in archive</td></tr>
        <tr><td>School GPA</td><td>Pending official PDF</td><td>Verify via NECTA / school office</td></tr>
      </tbody>
    </table>`,
  verification: `
    <table class="classic-table">
      <thead>
        <tr><th>Check</th><th>Guidance</th></tr>
      </thead>
      <tbody>
        <tr><td>Candidate Index</td><td>Match S2956/XXXX against official NECTA CSEE 2021 sheet.</td></tr>
        <tr><td>Official Records</td><td>Use school administration transcripts for formal applications.</td></tr>
      </tbody>
    </table>`
};

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("is-selected"));
    chip.classList.add("is-selected");
    if (archivePanel && views[chip.dataset.view]) {
      archivePanel.innerHTML = views[chip.dataset.view];
    }
  });
});

window.addEventListener("scroll", () => {
  if (!readMeter) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  readMeter.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
}, { passive: true });
