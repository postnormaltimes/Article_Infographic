// --- SCROLL ANIMATION: Intersection Observer ---
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
        observer.observe(section);
    });
});

// --- UTILITY: Label Wrapping Logic (16 char limit) ---
function wrapLabels(labels) {
    return labels.map(label => {
        if (label.length > 16) {
            const words = label.split(' ');
            const lines = [];
            let currentLine = words[0];

            for (let i = 1; i < words.length; i++) {
                if (currentLine.length + 1 + words[i].length <= 16) {
                    currentLine += ' ' + words[i];
                } else {
                    lines.push(currentLine);
                    currentLine = words[i];
                }
            }
            lines.push(currentLine);
            return lines;
        }
        return label;
    });
}

// --- UTILITY: Common Chart Options ---
const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            labels: { color: '#cbd5e1', font: { family: 'Inter' } }
        },
        tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            titleColor: '#38bdf8',
            bodyColor: '#f8fafc',
            borderColor: '#334155',
            borderWidth: 1,
            padding: 12,
            callbacks: {
                title: function (tooltipItems) {
                    const item = tooltipItems[0];
                    let label = item.chart.data.labels[item.dataIndex];
                    if (Array.isArray(label)) {
                        return label.join(' ');
                    } else {
                        return label;
                    }
                }
            }
        }
    },
    scales: {
        x: {
            grid: { color: '#334155' },
            ticks: { color: '#94a3b8' }
        },
        y: {
            grid: { color: '#334155' },
            ticks: { color: '#94a3b8' }
        }
    }
};

// --- CHART 1: THE PARADOX (Dual Axis) ---
const ctxParadox = document.getElementById('paradoxChart').getContext('2d');
const labelsParadox = ['2008', '2010', '2012', '2014', '2016', '2018', '2020', '2022', '2024'];

new Chart(ctxParadox, {
    type: 'line',
    data: {
        labels: labelsParadox,
        datasets: [
            {
                label: 'VRE Capacity (GW)',
                data: [25, 45, 65, 85, 98, 115, 130, 145, 161], // Approximate trend based on 6x growth
                borderColor: '#10b981', // Emerald
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                yAxisID: 'y',
                tension: 0.4,
                fill: true
            },
            {
                label: 'Contracted Reserves (GW)',
                data: [7.5, 7.2, 6.8, 6.0, 5.5, 4.8, 4.2, 3.8, 3.5], // Approximate ~50% drop
                borderColor: '#3b82f6', // Blue
                borderDash: [5, 5],
                yAxisID: 'y1',
                tension: 0.4
            }
        ]
    },
    options: {
        ...commonOptions,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        scales: {
            x: commonOptions.scales.x,
            y: {
                ...commonOptions.scales.y,
                type: 'linear',
                display: true,
                position: 'left',
                title: { display: true, text: 'Installed Capacity (GW)', color: '#10b981' }
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                grid: { drawOnChartArea: false },
                title: { display: true, text: 'Reserves (GW)', color: '#3b82f6' }
            }
        }
    }
});

// --- CHART 2: FORECAST ERROR (Bar) ---
const ctxForecast = document.getElementById('forecastChart').getContext('2d');
const labelsForecast = wrapLabels(['Early 2010s Forecast Error', 'Current 2024 Forecast Error']);

new Chart(ctxForecast, {
    type: 'bar',
    data: {
        labels: labelsForecast,
        datasets: [{
            label: 'Wind Power nRMSE (%)',
            data: [12.5, 4.0], // Midpoints of 10-15% and 3-5%
            backgroundColor: ['#3b82f6', '#06b6d4'],
            borderRadius: 8
        }]
    },
    options: {
        ...commonOptions,
        indexAxis: 'y', // Horizontal bar for better readability of text
        scales: {
            x: {
                ...commonOptions.scales.x,
                title: { display: true, text: 'Normalized RMSE (%)', color: '#94a3b8' }
            },
            y: commonOptions.scales.y
        }
    }
});

// --- CHART 3: INTRADAY VOLUME (Area) ---
const ctxIntraday = document.getElementById('intradayChart').getContext('2d');
const labelsIntraday = ['2012', '2014', '2016', '2018', '2020', '2022'];

new Chart(ctxIntraday, {
    type: 'line',
    data: {
        labels: labelsIntraday,
        datasets: [{
            label: 'Intraday Trading Volume (TWh)',
            data: [15, 25, 40, 52, 65, 79], // Trend towards 79 TWh
            borderColor: '#06b6d4', // Cyan
            backgroundColor: 'rgba(6, 182, 212, 0.2)',
            fill: true,
            tension: 0.3
        }]
    },
    options: commonOptions
});

// --- CHART 4: COST MIGRATION (Stacked Bar) ---
const ctxCost = document.getElementById('costChart').getContext('2d');
const labelsCost = ['2013', '2015', '2017', '2019', '2021', '2023'];

new Chart(ctxCost, {
    type: 'bar',
    data: {
        labels: labelsCost,
        datasets: [
            {
                label: 'Balancing Reserves Cost (€ Bn)',
                data: [0.3, 0.25, 0.2, 0.18, 0.15, 0.15], // Conceptual stable/low trend
                backgroundColor: '#3b82f6'
            },
            {
                label: 'Redispatch Costs (€ Bn)',
                data: [0.11, 0.4, 0.9, 1.3, 2.1, 3.2], // Exploding trend to >3bn
                backgroundColor: '#f97316'
            }
        ]
    },
    options: {
        ...commonOptions,
        scales: {
            x: { stacked: true, ...commonOptions.scales.x },
            y: {
                stacked: true,
                ...commonOptions.scales.y,
                title: { display: true, text: 'Cost (€ Billions)', color: '#94a3b8' }
            }
        }
    }
});
