/* ============================================
   SALES ANALYTICS DASHBOARD - Application Logic
   ============================================ */

// ─── Data Generation ────────────────────────────────────────────────────────────

const CATEGORIES = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Beauty', 'Toys', 'Food & Beverage'];
const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa'];

const PRODUCTS = {
    'Electronics': ['Wireless Headphones', 'Smart Watch Pro', '4K Monitor', 'Bluetooth Speaker', 'Laptop Stand', 'USB-C Hub', 'Mechanical Keyboard', 'Webcam HD'],
    'Clothing': ['Denim Jacket', 'Running Shoes', 'Cotton T-Shirt Pack', 'Winter Parka', 'Yoga Pants', 'Silk Scarf', 'Leather Belt', 'Wool Sweater'],
    'Home & Garden': ['LED Desk Lamp', 'Plant Pot Set', 'Throw Blanket', 'Wall Art Canvas', 'Scented Candles', 'Kitchen Organizer', 'Garden Tool Kit', 'Shower Curtain'],
    'Sports': ['Yoga Mat', 'Dumbbells Set', 'Resistance Bands', 'Jump Rope', 'Water Bottle', 'Gym Bag', 'Tennis Racket', 'Boxing Gloves'],
    'Books': ['JavaScript Guide', 'Data Science Handbook', 'Sci-Fi Novel', 'Cooking Masterclass', 'Self-Help Bestseller', 'History of Art', 'Business Strategy', 'Poetry Collection'],
    'Beauty': ['Moisturizer SPF', 'Vitamin C Serum', 'Lip Gloss Set', 'Hair Oil', 'Face Mask Pack', 'Perfume Eau de', 'Nail Polish Kit', 'Makeup Brush Set'],
    'Toys': ['Building Blocks', 'RC Car', 'Board Game Classic', 'Plush Teddy', 'Puzzle 1000pc', 'Science Kit', 'Art Supplies Set', 'Action Figure'],
    'Food & Beverage': ['Organic Coffee', 'Protein Bars', 'Green Tea Pack', 'Chocolate Box', 'Granola Mix', 'Hot Sauce Set', 'Dried Fruit Bag', 'Energy Drink Pack']
};

const FIRST_NAMES = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'James', 'Sophia', 'Lucas', 'Mia', 'Ethan', 'Isabella', 'Mason', 'Charlotte', 'Logan', 'Amelia', 'Aiden', 'Harper', 'Elijah', 'Evelyn', 'Jack', 'Aria', 'Ben', 'Luna', 'Daniel', 'Chloe', 'Henry', 'Grace', 'Alex', 'Zoe', 'Ryan'];
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Clark', 'Lewis', 'Young'];

const STATUSES = ['Completed', 'Completed', 'Completed', 'Completed', 'Completed', 'Pending', 'Pending', 'Cancelled']; // weighted

function seededRandom(seed) {
    let s = seed;
    return function () {
        s = (s * 16807 + 0) % 2147483647;
        return (s - 1) / 2147483646;
    };
}

const rand = seededRandom(42);

function randomItem(arr) {
    return arr[Math.floor(rand() * arr.length)];
}

function generateTransactions(count) {
    const transactions = [];
    for (let i = 0; i < count; i++) {
        const month = Math.floor(rand() * 12);
        const day = Math.floor(rand() * 28) + 1;
        const category = randomItem(CATEGORIES);
        const product = randomItem(PRODUCTS[category]);
        const region = randomItem(REGIONS);

        // Price ranges by category
        const priceRanges = {
            'Electronics': [29, 499], 'Clothing': [15, 199], 'Home & Garden': [12, 149],
            'Sports': [10, 179], 'Books': [8, 49], 'Beauty': [9, 89],
            'Toys': [7, 79], 'Food & Beverage': [5, 59]
        };
        const [minP, maxP] = priceRanges[category];
        const price = +(minP + rand() * (maxP - minP)).toFixed(2);
        const quantity = Math.floor(rand() * 4) + 1;
        const amount = +(price * quantity).toFixed(2);

        // Seasonal variation: higher sales in Q4 (holiday season)
        const seasonalWeight = month >= 9 ? 1.4 : month >= 5 && month <= 7 ? 1.15 : 1;
        const adjustedAmount = +(amount * seasonalWeight).toFixed(2);

        transactions.push({
            id: `ORD-${String(10000 + i).slice(1)}`,
            date: new Date(2025, month, day),
            customer: `${randomItem(FIRST_NAMES)} ${randomItem(LAST_NAMES)}`,
            product,
            category,
            region,
            quantity,
            amount: adjustedAmount,
            status: randomItem(STATUSES)
        });
    }
    return transactions.sort((a, b) => b.date - a.date);
}

const allTransactions = generateTransactions(500);

// ─── Chart Color Palette ────────────────────────────────────────────────────────

const CHART_COLORS = [
    '#6366f1', '#a855f7', '#22d3ee', '#10b981',
    '#f59e0b', '#f43f5e', '#38bdf8', '#fb923c',
    '#84cc16', '#ec4899'
];

const CHART_COLORS_TRANSPARENT = CHART_COLORS.map(c => c + '22');

// ─── Helpers ────────────────────────────────────────────────────────────────────

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function filterTransactions(data, dateRange, category) {
    let filtered = [...data];

    if (dateRange !== 'all') {
        const quarterMap = { q1: [0, 2], q2: [3, 5], q3: [6, 8], q4: [9, 11] };
        const [start, end] = quarterMap[dateRange];
        filtered = filtered.filter(t => {
            const m = t.date.getMonth();
            return m >= start && m <= end;
        });
    }

    if (category !== 'all') {
        filtered = filtered.filter(t => t.category === category);
    }

    return filtered;
}

function computeKPIs(data) {
    const completedData = data.filter(t => t.status !== 'Cancelled');
    const totalRevenue = completedData.reduce((sum, t) => sum + t.amount, 0);
    const totalOrders = completedData.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const uniqueCustomers = new Set(completedData.map(t => t.customer)).size;
    return { totalRevenue, totalOrders, avgOrderValue, uniqueCustomers };
}

function formatCurrency(value) {
    if (value >= 1000000) return '$' + (value / 1000000).toFixed(2) + 'M';
    if (value >= 1000) return '$' + (value / 1000).toFixed(1) + 'K';
    return '$' + value.toFixed(2);
}

function formatNumber(value) {
    return value.toLocaleString();
}

// ─── Animated Counter ───────────────────────────────────────────────────────────

function animateValue(element, start, end, duration, formatter) {
    const startTime = performance.now();
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = start + (end - start) * eased;
        element.textContent = formatter(current);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ─── Chart Instances ────────────────────────────────────────────────────────────

let charts = {};

Chart.defaults.color = '#8b8ba7';
Chart.defaults.borderColor = 'rgba(255,255,255,0.05)';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.plugins.legend.labels.padding = 16;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.pointStyleWidth = 10;
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(10, 10, 30, 0.9)';
Chart.defaults.plugins.tooltip.titleFont = { weight: '600', size: 13 };
Chart.defaults.plugins.tooltip.bodyFont = { size: 12 };
Chart.defaults.plugins.tooltip.padding = 12;
Chart.defaults.plugins.tooltip.cornerRadius = 8;
Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
Chart.defaults.plugins.tooltip.borderWidth = 1;

function createRevenueTrendChart(data) {
    const ctx = document.getElementById('revenue-trend-chart').getContext('2d');
    const monthlyRevenue = Array(12).fill(0);
    const monthlyOrders = Array(12).fill(0);
    data.filter(t => t.status !== 'Cancelled').forEach(t => {
        const m = t.date.getMonth();
        monthlyRevenue[m] += t.amount;
        monthlyOrders[m]++;
    });

    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.3)');
    gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');

    if (charts.revenueTrend) charts.revenueTrend.destroy();
    charts.revenueTrend = new Chart(ctx, {
        type: 'line',
        data: {
            labels: MONTH_LABELS,
            datasets: [{
                label: 'Revenue',
                data: monthlyRevenue.map(v => +v.toFixed(2)),
                borderColor: '#6366f1',
                backgroundColor: gradient,
                borderWidth: 2.5,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#6366f1',
                pointBorderColor: '#0a0a1a',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 7,
                pointHoverBackgroundColor: '#818cf8'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { intersect: false, mode: 'index' },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: ctx => `Revenue: ${formatCurrency(ctx.parsed.y)}`
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: v => formatCurrency(v)
                    }
                }
            }
        }
    });
}

function createCategoryChart(data) {
    const ctx = document.getElementById('category-chart').getContext('2d');
    const categoryTotals = {};
    data.filter(t => t.status !== 'Cancelled').forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    const labels = Object.keys(categoryTotals).sort((a, b) => categoryTotals[b] - categoryTotals[a]);
    const values = labels.map(l => +categoryTotals[l].toFixed(2));

    if (charts.category) charts.category.destroy();
    charts.category = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{
                data: values,
                backgroundColor: CHART_COLORS.slice(0, labels.length),
                borderColor: 'rgba(10, 10, 26, 0.8)',
                borderWidth: 3,
                hoverBorderColor: 'rgba(255,255,255,0.2)',
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '62%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { font: { size: 11 }, padding: 12 }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => ` ${ctx.label}: ${formatCurrency(ctx.raw)} (${((ctx.raw / values.reduce((a, b) => a + b, 0)) * 100).toFixed(1)}%)`
                    }
                }
            }
        }
    });
}

function createRegionChart(data) {
    const ctx = document.getElementById('region-chart').getContext('2d');
    const regionTotals = {};
    data.filter(t => t.status !== 'Cancelled').forEach(t => {
        regionTotals[t.region] = (regionTotals[t.region] || 0) + t.amount;
    });

    const labels = Object.keys(regionTotals).sort((a, b) => regionTotals[b] - regionTotals[a]);
    const values = labels.map(l => +regionTotals[l].toFixed(2));

    if (charts.region) charts.region.destroy();
    charts.region = new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels,
            datasets: [{
                data: values,
                backgroundColor: CHART_COLORS.slice(0, labels.length).map(c => c + '99'),
                borderColor: CHART_COLORS.slice(0, labels.length),
                borderWidth: 1.5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { font: { size: 11 }, padding: 12 }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => ` ${ctx.label}: ${formatCurrency(ctx.raw)}`
                    }
                }
            },
            scales: {
                r: {
                    ticks: { display: false },
                    grid: { color: 'rgba(255,255,255,0.05)' }
                }
            }
        }
    });
}

function createTopProductsChart(data) {
    const ctx = document.getElementById('top-products-chart').getContext('2d');
    const productTotals = {};
    data.filter(t => t.status !== 'Cancelled').forEach(t => {
        productTotals[t.product] = (productTotals[t.product] || 0) + t.amount;
    });

    const sorted = Object.entries(productTotals).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const labels = sorted.map(s => s[0]);
    const values = sorted.map(s => +s[1].toFixed(2));

    if (charts.topProducts) charts.topProducts.destroy();
    charts.topProducts = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Revenue',
                data: values,
                backgroundColor: CHART_COLORS.slice(0, 10).map(c => c + 'cc'),
                borderColor: CHART_COLORS.slice(0, 10),
                borderWidth: 1,
                borderRadius: 4,
                borderSkipped: false
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: ctx => ` Revenue: ${formatCurrency(ctx.raw)}`
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: { callback: v => formatCurrency(v) },
                    grid: { color: 'rgba(255,255,255,0.04)' }
                },
                y: {
                    grid: { display: false },
                    ticks: { font: { size: 11 } }
                }
            }
        }
    });
}

function createMonthlyComparisonChart(data) {
    const ctx = document.getElementById('monthly-comparison-chart').getContext('2d');
    const monthlyRevenue = Array(12).fill(0);
    const monthlyOrders = Array(12).fill(0);
    data.filter(t => t.status !== 'Cancelled').forEach(t => {
        const m = t.date.getMonth();
        monthlyRevenue[m] += t.amount;
        monthlyOrders[m]++;
    });

    if (charts.monthlyComparison) charts.monthlyComparison.destroy();
    charts.monthlyComparison = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: MONTH_LABELS,
            datasets: [
                {
                    label: 'Revenue ($)',
                    data: monthlyRevenue.map(v => +v.toFixed(2)),
                    backgroundColor: 'rgba(99, 102, 241, 0.65)',
                    borderColor: '#6366f1',
                    borderWidth: 1,
                    borderRadius: 5,
                    yAxisID: 'y'
                },
                {
                    label: 'Orders',
                    data: monthlyOrders,
                    type: 'line',
                    borderColor: '#22d3ee',
                    backgroundColor: 'rgba(34, 211, 238, 0.1)',
                    borderWidth: 2.5,
                    pointRadius: 4,
                    pointBackgroundColor: '#22d3ee',
                    pointBorderColor: '#0a0a1a',
                    pointBorderWidth: 2,
                    tension: 0.3,
                    fill: true,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { intersect: false, mode: 'index' },
            plugins: {
                legend: {
                    position: 'top',
                    labels: { font: { size: 12 } }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => {
                            if (ctx.dataset.label.includes('Revenue'))
                                return ` Revenue: ${formatCurrency(ctx.raw)}`;
                            return ` Orders: ${ctx.raw}`;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    position: 'left',
                    ticks: { callback: v => formatCurrency(v) },
                    grid: { color: 'rgba(255,255,255,0.04)' }
                },
                y1: {
                    beginAtZero: true,
                    position: 'right',
                    grid: { display: false },
                    ticks: { stepSize: 5 }
                }
            }
        }
    });
}

// ─── KPI Updates ────────────────────────────────────────────────────────────────

function updateKPIs(data) {
    const kpis = computeKPIs(data);
    const allKPIs = computeKPIs(allTransactions);

    // Animate values
    animateValue(
        document.getElementById('kpi-revenue-value'),
        0, kpis.totalRevenue, 1200,
        v => formatCurrency(v)
    );
    animateValue(
        document.getElementById('kpi-orders-value'),
        0, kpis.totalOrders, 1200,
        v => formatNumber(Math.round(v))
    );
    animateValue(
        document.getElementById('kpi-aov-value'),
        0, kpis.avgOrderValue, 1200,
        v => formatCurrency(v)
    );
    animateValue(
        document.getElementById('kpi-customers-value'),
        0, kpis.uniqueCustomers, 1200,
        v => formatNumber(Math.round(v))
    );

    // Change percentages (comparing first half vs second half of data as a proxy)
    const halfIdx = Math.floor(data.length / 2);
    const firstHalf = computeKPIs(data.slice(halfIdx));
    const secondHalf = computeKPIs(data.slice(0, halfIdx));

    function setChange(elementId, current, previous) {
        const el = document.getElementById(elementId);
        if (previous === 0) {
            el.textContent = '+100%';
            el.className = 'kpi-change positive';
            return;
        }
        const pct = ((current - previous) / previous * 100).toFixed(1);
        el.textContent = (pct >= 0 ? '+' : '') + pct + '%';
        el.className = 'kpi-change ' + (pct >= 0 ? 'positive' : 'negative');
    }

    setChange('kpi-revenue-change', secondHalf.totalRevenue, firstHalf.totalRevenue);
    setChange('kpi-orders-change', secondHalf.totalOrders, firstHalf.totalOrders);
    setChange('kpi-aov-change', secondHalf.avgOrderValue, firstHalf.avgOrderValue);
    setChange('kpi-customers-change', secondHalf.uniqueCustomers, firstHalf.uniqueCustomers);
}

// ─── Table Rendering ────────────────────────────────────────────────────────────

let tableData = [];
let tablePageSize = 20;
let tableShown = 0;
let sortColumn = 'date';
let sortDirection = 'desc';

function renderTable(data) {
    tableData = data;
    tableShown = 0;
    loadMoreRows();
    document.getElementById('table-count').textContent = `${data.length} records`;
}

function loadMoreRows() {
    const tbody = document.getElementById('transactions-body');
    if (tableShown === 0) tbody.innerHTML = '';

    const nextBatch = tableData.slice(tableShown, tableShown + tablePageSize);
    nextBatch.forEach(t => {
        const tr = document.createElement('tr');
        const statusClass = `status-${t.status.toLowerCase()}`;
        tr.innerHTML = `
            <td>${t.id}</td>
            <td>${t.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
            <td>${t.customer}</td>
            <td>${t.product}</td>
            <td>${t.category}</td>
            <td>${t.region}</td>
            <td>$${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
            <td><span class="status-badge ${statusClass}">${t.status}</span></td>
        `;
        tbody.appendChild(tr);
    });

    tableShown += nextBatch.length;

    const btn = document.getElementById('load-more-btn');
    btn.style.display = tableShown >= tableData.length ? 'none' : 'inline-block';
}

function sortTable(column) {
    if (sortColumn === column) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        sortColumn = column;
        sortDirection = 'asc';
    }

    // Update sort arrows
    document.querySelectorAll('thead th').forEach(th => th.classList.remove('sorted'));
    const activeTh = document.querySelector(`th[data-sort="${column}"]`);
    if (activeTh) {
        activeTh.classList.add('sorted');
        activeTh.querySelector('.sort-arrow').textContent = sortDirection === 'asc' ? '↑' : '↓';
    }

    tableData.sort((a, b) => {
        let va, vb;
        switch (column) {
            case 'id': va = a.id; vb = b.id; break;
            case 'date': va = a.date.getTime(); vb = b.date.getTime(); break;
            case 'customer': va = a.customer; vb = b.customer; break;
            case 'product': va = a.product; vb = b.product; break;
            case 'category': va = a.category; vb = b.category; break;
            case 'region': va = a.region; vb = b.region; break;
            case 'amount': va = a.amount; vb = b.amount; break;
            case 'status': va = a.status; vb = b.status; break;
            default: return 0;
        }

        if (typeof va === 'string') {
            return sortDirection === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
        }
        return sortDirection === 'asc' ? va - vb : vb - va;
    });

    tableShown = 0;
    loadMoreRows();
}

// ─── Populate Category Filter ───────────────────────────────────────────────────

function populateCategoryFilter() {
    const select = document.getElementById('category-filter');
    CATEGORIES.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
    });
}

// ─── Main Update Function ───────────────────────────────────────────────────────

function updateDashboard() {
    const dateRange = document.getElementById('date-range').value;
    const category = document.getElementById('category-filter').value;
    const filtered = filterTransactions(allTransactions, dateRange, category);

    updateKPIs(filtered);
    createRevenueTrendChart(filtered);
    createCategoryChart(filtered);
    createRegionChart(filtered);
    createTopProductsChart(filtered);
    createMonthlyComparisonChart(filtered);
    renderTable(filtered);
}

// ─── Event Listeners ────────────────────────────────────────────────────────────

document.getElementById('date-range').addEventListener('change', updateDashboard);
document.getElementById('category-filter').addEventListener('change', updateDashboard);
document.getElementById('load-more-btn').addEventListener('click', loadMoreRows);

document.querySelectorAll('thead th[data-sort]').forEach(th => {
    th.addEventListener('click', () => sortTable(th.dataset.sort));
});

// ─── Initialize ─────────────────────────────────────────────────────────────────

populateCategoryFilter();
updateDashboard();
