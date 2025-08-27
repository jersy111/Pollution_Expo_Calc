// Update cities based on selected state
function updateCities() {
  const state = document.getElementById("state").value;
  const citySelect = document.getElementById("city");
  citySelect.innerHTML = '<option value="manual">Other (Enter manually)</option>';

  if (stateCityMap[state]) {
    stateCityMap[state].forEach(city => {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      citySelect.appendChild(option);
    });
  }
}

// Toggle theme
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// Show/hide manual AQI input
document.getElementById("city").addEventListener("change", function () {
  const manual = document.getElementById("manualAQI");
  manual.style.display = this.value === "manual" ? "block" : "none";

  // Optional: autofill AQI when city is selected
  if (this.value !== "manual" && aqiMap[this.value]) {
    document.getElementById("aqi").value = aqiMap[this.value];
  } else {
    document.getElementById("aqi").value = "";
  }
});

// Calculate exposure dose
function calculateDose() {
  let AQI;
  const citySelect = document.getElementById("city");
  const selectedCity = citySelect.value;

  if (selectedCity === "manual") {
    const manualInput = document.getElementById("manualInput").value;
    AQI = parseFloat(manualInput);
  } else {
    // Get AQI from city name
    AQI = aqiMap[selectedCity] || NaN;
  }

  const hours = parseFloat(document.getElementById("hours").value);
  const activityFactor = parseFloat(document.getElementById("activity").value);
  const timeFactor = parseFloat(document.getElementById("time").value);
  const days = parseFloat(document.getElementById("days").value);
  const ageGroup = document.getElementById("age").value;

  // 🛑 Validate
  if (
    isNaN(AQI) || AQI <= 0 ||
    isNaN(hours) || hours <= 0 ||
    isNaN(days) || days <= 0
  ) {
    alert("Please enter all valid numeric values.");
    return;
  }

  // ✅ Calculation
  const dailyDose = AQI * hours * activityFactor * timeFactor;
  const monthlyDose = dailyDose * days * 4;

  let risk = "";
  let riskClass = "";
  if (dailyDose < 100) {
    risk = "Low Exposure";
    riskClass = "low";
  } else if (dailyDose < 200) {
    risk = "Moderate Exposure";
    riskClass = "moderate";
  } else {
    risk = "High Exposure";
    riskClass = "high";
  }

  const advice = {
    adult: "Avoid prolonged outdoor time in peak hours.",
    child: "Limit exposure, especially during playtime.",
    elderly: "Stay indoors when possible; air quality is sensitive."
  };

  // Save result
  localStorage.setItem("prevDose", dailyDose.toFixed(2));
  localStorage.setItem("currentDose", dailyDose.toFixed(2));

  // Show result
  document.getElementById("result").innerHTML = `
    <strong>Daily Dose:</strong> ${dailyDose.toFixed(2)}<br>
    <strong>Monthly Dose:</strong> ${monthlyDose.toFixed(2)}<br>
    <strong>Risk Level:</strong> <span class="${riskClass}">${risk}</span><br>
    <strong>Advice:</strong> ${advice[ageGroup]}
  `;
  document.getElementById("result").style.display = "block";
  document.getElementById("pdf").style.display = "block";
}


// PDF download
function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text("Pollution Exposure Report", 10, 20);
  const lines = document.getElementById("result").innerText.split("\n");
  let y = 30;
  lines.forEach(line => {
    doc.text(line, 10, y);
    y += 10;
  });
  doc.save("Pollution_Exposure_Result.pdf");
}
