import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LabelList, ResponsiveContainer } from 'recharts';

const BAR_COLOR = '#2a78d6';
const BAR_HOVER_COLOR = '#1c5cab';

function formatCurrency(value) {
  return `$${value.toLocaleString()}`;
}

function CategoryTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;

  const { category, amount } = payload[0].payload;

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-value">{formatCurrency(amount)}</div>
      <div className="chart-tooltip-label">{category}</div>
    </div>
  );
}

function SpendingByCategoryChart({ transactions }) {
  const totalsByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((totals, t) => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
      return totals;
    }, {});

  const data = Object.entries(totalsByCategory)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <div className="chart-card">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p className="chart-empty">No expenses yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={Math.max(data.length * 44, 120)}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 48, left: 8, bottom: 4 }}
          >
            <CartesianGrid horizontal={false} stroke="#e1e0d9" />
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="category"
              width={100}
              tickLine={false}
              axisLine={{ stroke: '#c3c2b7' }}
              tick={{ fill: '#52514e', fontSize: 13 }}
            />
            <Tooltip cursor={{ fill: '#f5f5f5' }} content={<CategoryTooltip />} />
            <Bar
              dataKey="amount"
              fill={BAR_COLOR}
              activeBar={{ fill: BAR_HOVER_COLOR }}
              radius={[0, 4, 4, 0]}
              maxBarSize={24}
            >
              <LabelList
                dataKey="amount"
                position="right"
                formatter={formatCurrency}
                fill="#0b0b0b"
                fontSize={13}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default SpendingByCategoryChart
