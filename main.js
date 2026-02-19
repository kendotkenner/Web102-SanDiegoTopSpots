alert("main.js loaded successfully!");
document.addEventListener("DOMContentLoaded", async () => {
  console.log("js is running");

  const tbody = document.querySelector("#top-spots tbody");

  const response = await fetch("data.json");
  const spots = await response.json();

  spots.forEach((spot) => {

    console.log("Spots loaded:", spots);
    console.log("Tbody element:", tbody);
    
    const tr = document.createElement("tr");

    const nameTd = document.createElement("td");
    nameTd.textContent = spot.name;

    const descTd = document.createElement("td");
    descTd.textContent = spot.description;

    const linkTd = document.createElement("td");
    const a = document.createElement("a");

    const lat = spot.location[0];
    const lng = spot.location[1];

    a.href = `https://www.google.com/maps?q=${lat},${lng}`;
    a.textContent = "Open in Google Maps";
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    linkTd.appendChild(a);

    tr.appendChild(nameTd);
    tr.appendChild(descTd);
    tr.appendChild(linkTd);

    tbody.appendChild(tr);
  });
});
