const revenueCtx = document.getElementById('revenueChart');
const allocationCtx = document.getElementById('allocationChart');

new Chart(revenueCtx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue',
        data: [12600, 13750, 14800, 15900, 17050, 18220],
        borderColor: '#5f6cff',
        backgroundColor: 'rgba(95, 108, 255, 0.22)',
        fill: true,
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#5f6cff',
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#0c1631',
        titleColor: '#fff',
        bodyColor: '#e9ecf8',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#8da1c4',
        },
      },
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(255,255,255,0.06)',
        },
        ticks: {
          color: '#8da1c4',
        },
      },
    },
  },
});

new Chart(allocationCtx, {
  type: 'doughnut',
  data: {
    labels: ['Equities', 'Fixed Income', 'Cash', 'Crypto', 'Alternatives'],
    datasets: [
      {
        data: [42, 28, 12, 10, 8],
        backgroundColor: ['#5f6cff', '#00d9ff', '#94f7a8', '#ffd36f', '#e08bff'],
        borderWidth: 0,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#b8c4e0',
        },
      },
      tooltip: {
        backgroundColor: '#0c1631',
        titleColor: '#fff',
        bodyColor: '#e9ecf8',
      },
    },
    cutout: '65%',
  },
});
