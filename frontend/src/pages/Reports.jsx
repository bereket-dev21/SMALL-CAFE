
import { useMemo, useState } from "react";
import {
  ChartNoAxesCombined,
  TrendingUp,
  TrendingDown,
  Wallet,
  Download,
  CalendarDays,
  Receipt,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const weeklyData = [
  { day: "Mon", sales: 3200, expenses: 1200 },
  { day: "Tue", sales: 4500, expenses: 1800 },
  { day: "Wed", sales: 3800, expenses: 1500 },
  { day: "Thu", sales: 5200, expenses: 2100 },
  { day: "Fri", sales: 6100, expenses: 1900 },
  { day: "Sat", sales: 7500, expenses: 2500 },
  { day: "Sun", sales: 5800, expenses: 1700 },
];

const monthlyData = [
  { day: "Week 1", sales: 28000, expenses: 10500 },
  { day: "Week 2", sales: 32000, expenses: 12000 },
  { day: "Week 3", sales: 36500, expenses: 14500 },
  { day: "Week 4", sales: 41000, expenses: 16000 },
];

const yearlyData = [
  { day: "Jan", sales: 85000, expenses: 32000 },
  { day: "Feb", sales: 92000, expenses: 35000 },
  { day: "Mar", sales: 105000, expenses: 41000 },
  { day: "Apr", sales: 98000, expenses: 38000 },
  { day: "May", sales: 115000, expenses: 45000 },
  { day: "Jun", sales: 125000, expenses: 49000 },
  { day: "Jul", sales: 132000, expenses: 52000 },
  { day: "Aug", sales: 118000, expenses: 46000 },
  { day: "Sep", sales: 140000, expenses: 55000 },
  { day: "Oct", sales: 150000, expenses: 59000 },
  { day: "Nov", sales: 145000, expenses: 57000 },
  { day: "Dec", sales: 165000, expenses: 64000 },
];

const categoryData = [
  { name: "Coffee", value: 45 },
  { name: "Food", value: 25 },
  { name: "Tea", value: 18 },
  { name: "Drinks", value: 12 },
];

const COLORS = ["#e50914", "#ff555d", "#a80009", "#777777"];

function Reports() {
  const [period, setPeriod] = useState("Weekly");

  const chartData = useMemo(() => {
    if (period === "Monthly") return monthlyData;
    if (period === "Yearly") return yearlyData;
    return weeklyData;
  }, [period]);

  const totalSales = chartData.reduce(
    (sum, item) => sum + item.sales,
    0
  );

  const totalExpenses = chartData.reduce(
    (sum, item) => sum + item.expenses,
    0
  );

  const netProfit = totalSales - totalExpenses;
  const profitMargin = totalSales
    ? ((netProfit / totalSales) * 100).toFixed(1)
    : "0.0";

  const formatETB = (amount) =>
    `ETB ${Number(amount).toLocaleString()}`;

  const exportCSV = () => {
    const rows = [
      ["Period", period],
      ["Category", "Sales", "Expenses", "Net Profit"],
      ...chartData.map((item) => [
        item.day,
        item.sales,
        item.expenses,
        item.sales - item.expenses,
      ]),
      ["TOTAL", totalSales, totalExpenses, netProfit],
    ];

    const csvContent = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `worknesh-cafe-${period.toLowerCase()}-report.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <section className="page-content reports-page">
      <div className="welcome-row">
        <div>
          <p className="eyebrow">WORKNESH CAFE / BUSINESS ANALYTICS</p>
          <h1>Business Reports <span>✦</span></h1>
          <p className="welcome-subtitle">
            Analyze sales, expenses and café performance.
          </p>
        </div>

        <button className="primary-button" onClick={exportCSV}>
          <Download size={18} /> Export CSV
        </button>
      </div>

      <div className="reports-toolbar">
        <div className="reports-period">
          <CalendarDays size={18} />
          <span>Report Period</span>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="Weekly">Weekly</option>
            <option value="Monthly">Monthly</option>
            <option value="Yearly">Yearly</option>
          </select>
        </div>
      </div>

      <div className="reports-stats">
        <div className="stat-card">
          <div className="stat-icon"><TrendingUp size={21} /></div>
          <p className="stat-title">Total Sales</p>
          <h2>{formatETB(totalSales)}</h2>
          <div className="stat-change positive">Selected period</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><TrendingDown size={21} /></div>
          <p className="stat-title">Total Expenses</p>
          <h2>{formatETB(totalExpenses)}</h2>
          <div className="stat-change negative">Selected period</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><Wallet size={21} /></div>
          <p className="stat-title">Net Profit</p>
          <h2>{formatETB(netProfit)}</h2>
          <div className="stat-change positive">Sales minus expenses</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><ChartNoAxesCombined size={21} /></div>
          <p className="stat-title">Profit Margin</p>
          <h2>{profitMargin}%</h2>
          <div className="stat-change positive">Profit percentage</div>
        </div>
      </div>

      <div className="reports-chart-grid">
        <section className="panel reports-chart">
          <div className="panel-heading">
            <div>
              <h3>Sales vs Expenses</h3>
              <p>Financial performance for {period.toLowerCase()} period.</p>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#333333"
                  vertical={false}
                />
                <XAxis dataKey="day" stroke="#999999" />
                <YAxis
                  stroke="#999999"
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: "#171717",
                    border: "1px solid #444",
                    borderRadius: "10px",
                    color: "#fff",
                  }}
                  formatter={(value) => formatETB(value)}
                />
                <Legend />
                <Bar
                  dataKey="sales"
                  name="Sales"
                  fill="#e50914"
                  radius={[5, 5, 0, 0]}
                />
                <Bar
                  dataKey="expenses"
                  name="Expenses"
                  fill="#777777"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel category-chart">
          <div className="panel-heading">
            <div>
              <h3>Sales by Category</h3>
              <p>Sample sales distribution.</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={4}
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => `${value}%`}
                contentStyle={{
                  background: "#171717",
                  border: "1px solid #444",
                  borderRadius: "10px",
                  color: "#fff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="category-legend">
            {categoryData.map((item, index) => (
              <div className="reports-legend" key={item.name}>
                <span
                  className="legend-dot"
                  style={{ background: COLORS[index] }}
                />
                <span>{item.name}</span>
                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="panel reports-table-panel">
        <div className="panel-heading">
          <div>
            <h3><Receipt size={18} /> Financial Summary</h3>
            <p>Detailed breakdown for the selected period.</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>PERIOD</th>
                <th>SALES</th>
                <th>EXPENSES</th>
                <th>NET PROFIT</th>
              </tr>
            </thead>

            <tbody>
              {chartData.map((item) => (
                <tr key={item.day}>
                  <td><strong>{item.day}</strong></td>
                  <td>{formatETB(item.sales)}</td>
                  <td>{formatETB(item.expenses)}</td>
                  <td className="report-profit">
                    {formatETB(item.sales - item.expenses)}
                  </td>
                </tr>
              ))}

              <tr className="report-total-row">
                <td><strong>TOTAL</strong></td>
                <td><strong>{formatETB(totalSales)}</strong></td>
                <td><strong>{formatETB(totalExpenses)}</strong></td>
                <td className="report-profit">
                  <strong>{formatETB(netProfit)}</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>© 2026 WORKNESH CAFE Management System</span>
        <span>Crafted with care <span className="heart">♥</span></span>
      </footer>

      <p className="demo-notice">
        Sample report data for demonstration. Reports will use real sales and
        expense records after database integration.
      </p>
    </section>
  );
}

export default Reports;
