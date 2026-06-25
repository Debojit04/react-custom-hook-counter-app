import useCounter from '../hooks/useCounter';

const Counter = ({ title, initialValue }) => {
  const { count, increment, decrement, reset } = useCounter(initialValue);

  return (
    <div className="counter-card">
      <h2>{title}</h2>
      <h1>{count}</h1>

      <div className="button-group">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
