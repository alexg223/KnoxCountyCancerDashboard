let cancerData;
let cancerChart;

async function loadData() {
  const response = await fetch('data/cancer_data.json');
  cancerData = await response.json();
  renderChart();
}

function renderChart() {
  const labels = cancerData.map(d => d.year);
  const cases = cancerData.map(d => d.cases);
  const average = cancerData.map(d => d.average);

  if (cancerChart) cancerChart.destroy();

  cancerChart = new Chart(document.getElementById('cancerChart'), {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Actual Cases',
          data: cases,
          backgroundColor: '#e63946'
        },
        {
          label: 'Average Cases',
          data: average,
          backgroundColor: '#457b9d'
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Cancer Cases vs Average' }
      },
      scales: { y: { beginAtZero: true } }
    }
  });
}

loadData();
