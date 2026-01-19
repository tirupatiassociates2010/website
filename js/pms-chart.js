// PMS Strategy Section Interactive Chart
console.log('PMS Chart JS loaded');
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing chart');
    const chartData = {
        '2Y': { benchmark: 35, pms: 50 },
        '1Y': { benchmark: 30, pms: 45 },
        '6M': { benchmark: 25, pms: 40 },
        '3M': { benchmark: 20, pms: 30 },
        '1M': { benchmark: 10, pms: 20 },
        'Inception': { benchmark: 18, pms: 20.75 }
    };

    const benchmarkBar = document.querySelector('.benchmark-bar');
    const pmsBar = document.querySelector('.pms-bar');
    const benchmarkLabel = document.querySelector('.benchmark-label');
    const pmsLabel = document.querySelector('.pms-label');
    const timeframeBtns = document.querySelectorAll('.timeframe-btn');

    function animateBar(bar, targetHeight) {
        const fill = bar.querySelector('.bar-fill');
        const label = bar.querySelector('.percentage-label');

        // Reset animation
        fill.style.height = '5%';
        label.style.opacity = '0';

        // Animate after a short delay
        setTimeout(() => {
            fill.style.height = targetHeight + '%';
            label.style.opacity = '1';
        }, 100);
    }

    function updateChart(timeframe) {
        const data = chartData[timeframe];
        const maxValue = Math.max(data.benchmark, data.pms);

        // Calculate heights as percentage of max value
        const benchmarkHeight = (data.benchmark / maxValue) * 100;
        const pmsHeight = (data.pms / maxValue) * 100;

        // Update y-axis labels dynamically
        const yAxisLabels = document.querySelectorAll('.y-axis .axis-label');
        for (let i = 0; i < yAxisLabels.length; i++) {
            const labelValue = Math.round((maxValue / 5) * i);
            yAxisLabels[i].textContent = labelValue + '%';
        }

        // Update labels
        benchmarkLabel.textContent = `+${data.benchmark}%`;
        pmsLabel.textContent = `+${data.pms}%`;

        // Animate bars
        animateBar(benchmarkBar, benchmarkHeight);
        animateBar(pmsBar, pmsHeight);

        // Update active button
        timeframeBtns.forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-timeframe="${timeframe}"]`).classList.add('active');
    }

    // Initialize with 2Y data
    updateChart('2Y');

    // Add click handlers to timeframe buttons
    timeframeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const timeframe = this.getAttribute('data-timeframe');
            updateChart(timeframe);
        });
    });

    // Initialize chart immediately with 1M as default
    updateChart('1M');

    // Optional: Add intersection observer for re-animation on scroll
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Re-trigger animation when section comes back into view
                updateChart('2Y');
            }
        });
    }, observerOptions);

    const pmsSection = document.querySelector('.pms-strategy-section');
    if (pmsSection) {
        observer.observe(pmsSection);
    }
});
