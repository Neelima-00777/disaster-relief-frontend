// Sidebar Navigation
const links = document.querySelectorAll(".sidebar a");
const sections = document.querySelectorAll(".content-section");

links.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    const target = link.getAttribute("data-target");
    sections.forEach(sec => sec.classList.add("hidden"));
    document.getElementById(target).classList.remove("hidden");
  });
});

// Add red danger zones dynamically to the map
window.addEventListener("DOMContentLoaded", () => {
  const mapContainer = document.getElementById("map-container");

  const zones = [
    { top: "40%", left: "45%" },
    { top: "60%", left: "30%" },
    { top: "50%", left: "70%" }
  ];

  zones.forEach(zone => {
    const div = document.createElement("div");
    div.classList.add("danger-zone");
    div.style.top = zone.top;
    div.style.left = zone.left;
    mapContainer.appendChild(div);
  });
});
