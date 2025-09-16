import ThemeToggle from './components/ThemeToggle';

export default function App() {
  return (
    <div className="min-h-screen p-4 bg-white dark:bg-gray-900 text-black dark:text-white">
      <ThemeToggle />
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Stock Analysis Dashboard</h1>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded">Market Cap Chart</div>
        <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded">Sector Chart</div>
        <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded col-span-2">Performance Curve</div>
        <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded">Candlestick Chart</div>
        <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded">Heatmap</div>
        <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded">Scanners</div>
      </main>
    </div>
  );
}