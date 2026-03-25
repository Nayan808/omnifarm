function scrollToSection() {
    document.getElementById("features").scrollIntoView({ behavior: "smooth" });
  }
  
  // Crop
  function predictCrop() {
    let rain = document.getElementById("rain").value;
    let result = rain > 150 ? "Rice 🌾" : "Wheat 🌾";
  
    document.getElementById("cropResult").innerText = result;
    document.getElementById("dashCrop").innerText = result;
  }
  
  // Disease
  function detectDisease() {
    let leaf = document.getElementById("leaf").value.toLowerCase();
    let result = leaf.includes("yellow") ? "Deficiency" :
                 leaf.includes("spots") ? "Fungal" : "Healthy";
  
    document.getElementById("diseaseResult").innerText = result;
    document.getElementById("dashDisease").innerText = result;
  }
  
  // Water
  function checkWater() {
    let moist = document.getElementById("moist").value;
    let result = moist < 30 ? "Water Needed 💧" : "Optimal";
  
    document.getElementById("waterResult").innerText = result;
    document.getElementById("dashWater").innerText = result;
  }