// Fetch records from localStorage
const records = JSON.parse(localStorage.getItem('records') || '[]');

// --- Gender Pie Chart ---
const genderCtx = document.getElementById('genderChart').getContext('2d');
const genderLabels = ['Male', 'Female', 'Other'];
const genderCounts = { Male: 0, Female: 0, Other: 0 };

// Count genders
records.forEach(r => {
  if (genderCounts[r.gender] !== undefined) genderCounts[r.gender]++;
});

// Create Pie Chart
new Chart(genderCtx, {
  type: 'pie',
  data: {
    labels: genderLabels,
    datasets: [{
      data: genderLabels.map(g => genderCounts[g]),
      backgroundColor: ['#2563eb', '#f43f5e', '#facc15']
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'bottom' } }
  }
});

// --- Age Bar Chart ---
const ageCtx = document.getElementById('ageChart').getContext('2d');
const ageGroups = ['0-18', '19-30', '31-45', '46+'];
const ageCounts = { '0-18': 0, '19-30': 0, '31-45': 0, '46+': 0 };

// Count age groups
records.forEach(r => {
  const a = Number(r.age);
  if (a <= 18) ageCounts['0-18']++;
  else if (a <= 30) ageCounts['19-30']++;
  else if (a <= 45) ageCounts['31-45']++;
  else ageCounts['46+']++;
});

// Create Bar Chart
new Chart(ageCtx, {
  type: 'bar',
  data: {
    labels: ageGroups,
    datasets: [{
      label: 'Age Groups',
      data: ageGroups.map(g => ageCounts[g]),
      backgroundColor: '#2563eb'
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});

// --- Location Bar Chart ---
const locationCtx = document.getElementById('locationChart').getContext('2d');
const cities = ['Lilongwe', 'Mzuzu', 'Blantyre'];
const locationCounts = { Lilongwe: 0, Mzuzu: 0, Blantyre: 0 };

// Count records for each city
records.forEach(r => {
  if (locationCounts[r.location] !== undefined) {
    locationCounts[r.location]++;
  }
});

// Create Bar Chart
new Chart(locationCtx, {
  type: 'bar',
  data: {
    labels: cities,
    datasets: [{
      label: 'Locations',
      data: cities.map(city => locationCounts[city]),
      backgroundColor: '#f43f5e'
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});
