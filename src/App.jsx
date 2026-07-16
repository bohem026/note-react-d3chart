import './App.css';
import LineChart from './components/LineChart';
import { BarChart, Pie } from '@d3plus/react';

function App() {
  const data = [10, 20, 35, 18, 42, 30, 55];
  const barData = [
    { id: 'alpha', x: 4, y: 7 },
    { id: 'alpha', x: 5, y: 25 },
    { id: 'alpha', x: 6, y: 13 },
    { id: 'beta', x: 4, y: 17 },
    { id: 'beta', x: 5, y: 8 },
    { id: 'beta', x: 6, y: 13 },
  ];
  const pieData = [
    { Type: 'Apple pie', Percentage: 30 },
    { Type: 'Butter pie', Percentage: 20 },
    { Type: 'Cherry pie', Percentage: 25 },
    { Type: 'Lemon pie', Percentage: 15 },
    { Type: 'Sugar pie', Percentage: 10 },
  ];
  const barConfig = {
    data: barData,
    groupBy: 'id',
    x: 'x',
    y: 'y',
  };
  const pieConfig = {
    data: pieData,
    groupBy: 'Type',
    value: 'Percentage',
  };

  return (
    <>
      <h1>D3 Chart</h1>
      <LineChart data={data} />
      <section style={{ height: '300px' }}>
        <BarChart config={barConfig} />
      </section>
      <section style={{ height: '300px' }}>
        <Pie config={pieConfig} />
      </section>
    </>
  );
}

export default App;
