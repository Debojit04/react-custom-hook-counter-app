import Counter from './components/Counter';

function App() {
  return (
    <div className="app-container">
      <h1>Reusable Counter App Using Custom Hook</h1>

      <div className="counters">
        <Counter title="Counter One" initialValue={0} />
        <Counter title="Counter Two" initialValue={10} />
        <Counter title="Counter Three" initialValue={20} />
      </div>
    </div>
  );
}

export default App;
