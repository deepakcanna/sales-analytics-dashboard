<p align="center">
  <img src="preview.png" alt="Sales Analytics Dashboard Preview" width="100%" />
</p>

<h1 align="center">📊 Sales Analytics Dashboard</h1>

<p align="center">
  An interactive e-commerce analytics dashboard with real-time data visualization, KPI tracking, and trend analysis.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white" alt="Chart.js" />
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-skills-demonstrated">Skills</a>
</p>

---

## ✨ Features

🎯 **4 KPI Cards** — Total Revenue, Orders, Avg Order Value, and Unique Customers with animated counters and trend indicators

📈 **5 Interactive Charts**
- **Revenue Trend** — Gradient area chart with monthly performance tracking
- **Sales by Category** — Doughnut chart with 8 product categories
- **Sales by Region** — Polar area chart with 5 geographic regions
- **Top 10 Products** — Horizontal bar chart ranked by revenue
- **Monthly Comparison** — Dual-axis combo chart (revenue bars + orders line)

🔍 **Smart Filters** — Date range (quarterly) and category selectors that update all visualizations instantly

📋 **Data Table** — Sortable, paginated table with 500 realistic e-commerce transactions

🎨 **Premium UI** — Dark glassmorphism design with ambient background effects, smooth micro-animations, and fully responsive layout

---

## 📸 Screenshots

<p align="center">
  <img src="preview.png" alt="Dashboard KPIs and Charts" width="48%" />
  &nbsp;
  <img src="preview-charts.png" alt="Region, Products, and Comparison Charts" width="48%" />
</p>

---

## 🚀 Quick Start

No build tools, no dependencies, no server — just open it in your browser!

```bash
# Clone the repository
git clone https://github.com/deepakcanna/sales-analytics-dashboard.git

# Open in browser
cd sales-analytics-dashboard
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

> 💡 **Live Demo**: [View Dashboard →](https://deepakcanna.github.io/sales-analytics-dashboard/)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|:---|:---|
| **HTML5** | Semantic page structure & SEO |
| **CSS3** | Glassmorphism, CSS Grid, animations, responsive design |
| **JavaScript** | Data generation, DOM manipulation, event handling |
| **[Chart.js](https://www.chartjs.org/)** | 5 chart types with custom gradients & tooltips |
| **[Google Fonts](https://fonts.google.com/)** | Inter typeface for modern typography |

---

## 📈 Skills Demonstrated

This project showcases key **Data Analyst** competencies:

| Skill | How It's Applied |
|:---|:---|
| **Data Visualization** | 5 chart types with custom colors, gradients, dual-axis, and interactive tooltips |
| **Data Transformation** | Filtering, aggregation, grouping, and percentage calculations |
| **KPI Design** | Business metrics with trend analysis and animated counters |
| **Dashboard Design** | Intuitive layout, filter-driven interactivity, visual hierarchy |
| **Data Storytelling** | Seasonal trends, regional distribution, product performance ranking |
| **Frontend Development** | Responsive CSS Grid, glassmorphism UI, micro-animations |

---

## 📂 Project Structure

```
sales-analytics-dashboard/
├── index.html          # Dashboard layout and structure
├── style.css           # Design system, animations, responsive styles
├── app.js              # Data generation, Chart.js configs, interactivity
├── preview.png         # Dashboard screenshot for README
├── preview-charts.png  # Charts screenshot for README
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

---

## 🧠 How It Works

1. **Data Generation** — `app.js` creates 500 realistic e-commerce transactions with seeded randomization for reproducible data across categories, regions, and products
2. **Visualization** — Chart.js renders 5 different chart types with custom styling, gradients, and dual-axis support
3. **Interactivity** — Filter changes trigger a complete dashboard re-render, recalculating KPIs and updating all charts
4. **Table Management** — Transactions are sortable by any column and loaded in paginated batches for performance

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the project
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Built with ❤️ as a Data Analyst portfolio project</sub>
</p>
