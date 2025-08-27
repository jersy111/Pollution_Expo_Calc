const stateCityMap = {
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Erode", "Vellore", "Tirunelveli", "Thoothukudi", "Nagercoil", "Karur", "Dindigul", "Cuddalore", "Nagapattinam", "Thanjavur", "Kanchipuram", "Tiruvannamalai", "Villupuram", "Ariyalur", "Perambalur", "Sivaganga", "Virudhunagar", "Ramanathapuram", "Namakkal", "Krishnagiri", "Dharmapuri", "Tenkasi", "Nilgiris"],

  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Solapur", "Amravati", "Kolhapur", "Thane", "Nanded", "Akola", "Jalgaon", "Latur", "Ahmednagar", "Sangli", "Satara", "Wardha", "Chandrapur", "Beed", "Ratnagiri"],

  "Delhi": ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi", "Central Delhi", "Shahdara", "Dwarka", "Karol Bagh", "Rohini"],

  "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Dharwad", "Belagavi", "Ballari", "Tumakuru", "Shivamogga", "Davangere"],

  "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Meerut", "Ghaziabad", "Noida", "Bareilly", "Prayagraj", "Aligarh"],

  "West Bengal": ["Kolkata", "Asansol", "Siliguri", "Durgapur", "Howrah", "Bardhaman", "Kharagpur", "Haldia", "Jalpaiguri", "Malda"],

  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Gandhinagar", "Nadiad", "Anand"],

  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Ajmer", "Bikaner", "Kota", "Alwar", "Bharatpur", "Sikar", "Pali"],

  "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Satna", "Rewa", "Ratlam", "Dewas"],

  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Rajahmundry", "Kadapa", "Tirupati", "Anantapur", "Eluru"],

  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam", "Mahbubnagar", "Nalgonda", "Ramagundam", "Siddipet", "Miryalaguda"],

  "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Arrah", "Begusarai", "Katihar", "Munger"],

  "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Hoshiarpur", "Moga", "Pathankot", "Abohar"],

  "Haryana": ["Faridabad", "Gurgaon", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar", "Sonipat", "Karnal", "Panchkula"],

  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Balasore", "Puri", "Bhadrak", "Baripada", "Jharsuguda"],

  "Chhattisgarh": ["Raipur", "Bhilai", "Durg", "Bilaspur", "Korba", "Rajnandgaon", "Jagdalpur", "Raigarh", "Ambikapur", "Dhamtari"],

  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Kannur", "Alappuzha", "Palakkad", "Malappuram", "Kottayam"],

  "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh", "Giridih", "Ramgarh", "Chaibasa", "Medininagar"],

  "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Bongaigaon", "Goalpara", "Karimganj"],

  "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Nainital", "Rishikesh", "Kashipur", "Ramnagar", "Pithoragarh", "Mussoorie"],

  "Himachal Pradesh": ["Shimla", "Dharamshala", "Mandi", "Solan", "Bilaspur", "Una", "Hamirpur", "Kullu", "Chamba", "Nahan"],

  "Tripura": ["Agartala", "Udaipur", "Kailasahar", "Dharmanagar", "Ambassa", "Belonia", "Khowai", "Kumarghat", "Ranirbazar", "Panisagar"],

  "Manipur": ["Imphal", "Thoubal", "Kakching", "Bishnupur", "Churachandpur", "Ukhrul", "Senapati", "Tamenglong", "Jiribam", "Moirang"],

  "Meghalaya": ["Shillong", "Tura", "Nongstoin", "Baghmara", "Jowai", "Williamnagar", "Resubelpara", "Mairang", "Mawkyrwat", "Ampati"],

  "Nagaland": ["Dimapur", "Kohima", "Mokokchung", "Tuensang", "Wokha", "Mon", "Zunheboto", "Phek", "Kiphire", "Longleng"],

  "Mizoram": ["Aizawl", "Lunglei", "Champhai", "Serchhip", "Kolasib", "Saiha", "Mamit", "Lawngtlai", "Hnahthial", "Saitual"],

  "Sikkim": ["Gangtok", "Namchi", "Gyalshing", "Mangan", "Rangpo", "Jorethang", "Singtam", "Ravangla", "Soreng", "Pakyong"],

  "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Tawang", "Ziro", "Pasighat", "Roing", "Tezu", "Bomdila", "Daporijo", "Aalo"],

  "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda", "Bicholim", "Curchorem", "Valpoi", "Canacona", "Sanquelim"],

  "Jammu & Kashmir": ["Srinagar", "Jammu", "Baramulla", "Anantnag", "Udhampur", "Kathua", "Sopore", "Rajouri", "Poonch", "Kupwara"],

  "Ladakh": ["Leh", "Kargil"],

  "Chandigarh": ["Chandigarh"],

  "Puducherry": ["Puducherry", "Karaikal", "Mahe", "Yanam"],

  "Andaman & Nicobar Islands": ["Port Blair", "Diglipur", "Mayabunder", "Rangat", "Hut Bay", "Bombooflat", "Ferrargunj"],

  "Dadra & Nagar Haveli and Daman & Diu": ["Silvassa", "Daman", "Diu"],

  "Lakshadweep": ["Kavaratti", "Agatti", "Amini", "Andrott", "Kalpeni", "Kadmat", "Chetlat", "Bitra", "Kiltan", "Minicoy"]
};
const aqiMap = {
  "Chennai": 110, "Coimbatore": 90, "Madurai": 100, "Tiruchirappalli": 85, "Salem": 95, "Erode": 80, "Vellore": 88,"Tirunelveli": 89, "Karur": 92,"Dindigul": 89,"Cuddalore": 90,"Nagapattinam": 88,"Thanjavur": 91,"Kanchipuram": 93,"Tiruvannamalai": 90,"Villupuram": 88,"Ariyalur": 86,"Perambalur": 85,"Sivaganga": 87,"Virudhunagar": 88,"Ramanathapuram": 86,"Namakkal": 90,"Krishnagiri": 89,"Dharmapuri": 87,"Tenkasi": 85, "Nilgiris": 80, 
  "Mumbai": 130, "Pune": 105, "Nagpur": 115, "Nashik": 100, "Aurangabad": 95,"Solapur": 110, "Amravati": 115, "Kolhapur": 98, "Thane": 125, "Nanded": 108, "Akola": 112, "Jalgaon": 105, "Latur": 100, "Ahmednagar": 102, "Sangli": 97, "Satara": 96, "Wardha": 104, "Chandrapur": 118, "Beed": 101, "Ratnagiri": 92,
  "New Delhi": 250, "South Delhi": 240, "North Delhi": 245, "East Delhi": 255, "West Delhi": 235,"New Delhi": 250, "North Delhi": 245, "South Delhi": 240, "East Delhi": 255, "West Delhi": 235, "Central Delhi": 248, "Shahdara": 252, "Dwarka": 238, "Karol Bagh": 243, "Rohini": 246,
  "Bengaluru": 92, "Mysuru": 78, "Mangaluru": 70, "Hubballi": 88, "Dharwad": 85,"Belagavi": 86, "Ballari": 89, "Tumakuru": 84, "Shivamogga": 83, "Davangere": 87,
  "Lucknow": 180, "Kanpur": 190, "Varanasi": 170, "Agra": 165, "Meerut": 160, "Ghaziabad": 158, "Noida": 150, "Bareilly": 140, "Prayagraj": 135, "Aligarh": 130,
"Kolkata": 175, "Asansol": 140, "Siliguri": 130, "Durgapur": 125, "Howrah": 135, "Bardhaman": 128, "Kharagpur": 122, "Haldia": 120, "Jalpaiguri": 118, "Malda": 115,
"Ahmedabad": 150, "Surat": 145, "Vadodara": 140, "Rajkot": 130, "Bhavnagar": 135, "Jamnagar": 130, "Junagadh": 125, "Gandhinagar": 120, "Nadiad": 118, "Anand": 115,
"Jaipur": 160, "Jodhpur": 145, "Udaipur": 120, "Ajmer": 125, "Bikaner": 150, "Kota": 138, "Alwar": 130, "Bharatpur": 125, "Sikar": 122, "Pali": 120,
"Bhopal": 138, "Indore": 140, "Jabalpur": 128, "Gwalior": 135, "Ujjain": 120, "Sagar": 125, "Satna": 120, "Rewa": 118, "Ratlam": 116, "Dewas": 114,
"Visakhapatnam": 132, "Vijayawada": 125, "Guntur": 118, "Nellore": 110, "Kurnool": 120, "Rajahmundry": 118, "Kadapa": 115, "Tirupati": 112, "Anantapur": 110, "Eluru": 108,
"Hyderabad": 135, "Warangal": 128, "Nizamabad": 122, "Karimnagar": 120, "Khammam": 118, "Mahbubnagar": 115, "Nalgonda": 113, "Ramagundam": 110, "Siddipet": 108, "Miryalaguda": 106,
"Patna": 190, "Gaya": 180, "Bhagalpur": 175, "Muzaffarpur": 160, "Purnia": 155, "Darbhanga": 150, "Arrah": 148, "Begusarai": 145, "Katihar": 143, "Munger": 140,
"Ludhiana": 160, "Amritsar": 145, "Jalandhar": 150, "Patiala": 140, "Bathinda": 135, "Mohali": 130, "Hoshiarpur": 128, "Moga": 125, "Pathankot": 122, "Abohar": 120,
"Faridabad": 175, "Gurgaon": 165, "Panipat": 160, "Ambala": 150, "Yamunanagar": 140, "Rohtak": 135, "Hisar": 130, "Sonipat": 128, "Karnal": 125, "Panchkula": 122,
"Bhubaneswar": 130, "Cuttack": 125, "Rourkela": 120, "Berhampur": 118, "Sambalpur": 122, "Balasore": 120, "Puri": 118, "Bhadrak": 115, "Baripada": 112, "Jharsuguda": 110,
  "Raipur": 140, "Bhilai": 135, "Durg": 130, "Bilaspur": 125, "Korba": 120, "Rajnandgaon": 115, "Jagdalpur": 110, "Raigarh": 108, "Ambikapur": 106, "Dhamtari": 104,
"Thiruvananthapuram": 60, "Kochi": 65, "Kozhikode": 70, "Thrissur": 68, "Kollam": 62, "Kannur": 66, "Alappuzha": 64, "Palakkad": 69, "Malappuram": 67, "Kottayam": 63,
"Ranchi": 125, "Jamshedpur": 130, "Dhanbad": 140, "Bokaro": 135, "Deoghar": 120, "Hazaribagh": 118, "Giridih": 115, "Ramgarh": 112, "Chaibasa": 110, "Medininagar": 108,
"Guwahati": 135, "Silchar": 120, "Dibrugarh": 118, "Jorhat": 116, "Nagaon": 114, "Tinsukia": 112, "Tezpur": 110, "Bongaigaon": 108, "Goalpara": 106, "Karimganj": 104,
"Dehradun": 120, "Haridwar": 118, "Roorkee": 115, "Haldwani": 112, "Nainital": 110, "Rishikesh": 108, "Kashipur": 106, "Ramnagar": 104, "Pithoragarh": 102, "Mussoorie": 100,
"Shimla": 90, "Dharamshala": 85, "Mandi": 88, "Solan": 86, "Bilaspur": 84, "Una": 83, "Hamirpur": 82, "Kullu": 80, "Chamba": 78, "Nahan": 76,
"Agartala": 110, "Udaipur": 105, "Kailasahar": 102, "Dharmanagar": 100, "Ambassa": 98, "Belonia": 96, "Khowai": 94, "Kumarghat": 92, "Ranirbazar": 90, "Panisagar": 88,
"Imphal": 100, "Thoubal": 95, "Kakching": 93, "Bishnupur": 91, "Churachandpur": 89, "Ukhrul": 87, "Senapati": 85, "Tamenglong": 83, "Jiribam": 81, "Moirang": 79,
"Shillong": 80, "Tura": 78, "Nongstoin": 76, "Baghmara": 74, "Jowai": 72, "Williamnagar": 70, "Resubelpara": 68, "Mairang": 66, "Mawkyrwat": 64, "Ampati": 62,
"Dimapur": 95, "Kohima": 90, "Mokokchung": 88, "Tuensang": 86, "Wokha": 84, "Mon": 82, "Zunheboto": 80, "Phek": 78, "Kiphire": 76, "Longleng": 74,
"Aizawl": 85, "Lunglei": 83, "Champhai": 81, "Serchhip": 79, "Kolasib": 77, "Saiha": 75, "Mamit": 73, "Lawngtlai": 71, "Hnahthial": 69, "Saitual": 67,
"Gangtok": 70, "Namchi": 68, "Gyalshing": 66, "Mangan": 64, "Rangpo": 62, "Jorethang": 60, "Singtam": 58, "Ravangla": 56, "Soreng": 54, "Pakyong": 52,
"Itanagar": 95, "Naharlagun": 93, "Tawang": 90, "Ziro": 88, "Pasighat": 86, "Roing": 84, "Tezu": 82, "Bomdila": 80, "Daporijo": 78, "Aalo": 76,
 "Panaji": 85, "Margao": 83, "Vasco da Gama": 82, "Mapusa": 80, "Ponda": 78, "Bicholim": 76, "Curchorem": 74, "Valpoi": 72, "Canacona": 70, "Sanquelim": 68,
"Srinagar": 130, "Jammu": 125, "Baramulla": 122, "Anantnag": 120, "Udhampur": 118, "Kathua": 116, "Sopore": 114, "Rajouri": 112, "Poonch": 110, "Kupwara": 108,
"Leh": 75, "Kargil": 73,
"Chandigarh": 115,
"Puducherry": 90, "Karaikal": 88, "Mahe": 85, "Yanam": 87,
"Port Blair": 60, "Diglipur": 58, "Mayabunder": 57, "Rangat": 56, "Hut Bay": 55, "Bombooflat": 54, "Ferrargunj": 53,
"Silvassa": 100, "Daman": 95, "Diu": 92,
"Kavaratti": 65, "Agatti": 63, "Amini": 62, "Andrott": 61, "Kalpeni": 60, "Kadmat": 59, "Chetlat": 58, "Bitra": 57, "Kiltan": 56, "Minicoy": 55

};
// Called when a state is selected
function updateCities() {
  const state = document.getElementById("state").value;
  const citySelect = document.getElementById("city");
  citySelect.innerHTML = "";

  const cities = stateCityMap[state] || [];

  cities.forEach(city => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    citySelect.appendChild(option);
  });

  const manualOption = document.createElement("option");
  manualOption.value = "manual";
  manualOption.textContent = "Other (Enter manually)";
  citySelect.appendChild(manualOption);
}

// Called once when page loads to populate state dropdown
window.onload = function () {
  const stateSelect = document.getElementById("state");
  for (let state in stateCityMap) {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateSelect.appendChild(option);
  }

  // Add event listener to update AQI when a city is selected
  document.getElementById("city").addEventListener("change", function () {
    const selectedCity = this.value;
    const aqiValue = aqiMap[selectedCity];
    document.getElementById("aqi").value = aqiValue !== undefined ? aqiValue : "";
  });
};
