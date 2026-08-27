import { useCounter } from "../contexts/CounterContext";

function Counter() {
  const { state, dispatch } = useCounter();

  return (
    <div className="card">
      <h2>🔢 Counter</h2>

      <div className="counter-number">
        {state.count}
      </div>

      <div className="counter-buttons">
        <button
          onClick={() =>
            dispatch({ type: "DECREMENT" })
          }
        >
          −
        </button>

        <button
          onClick={() =>
            dispatch({ type: "RESET" })
          }
        >
          Reset
        </button>

        <button
          onClick={() =>
            dispatch({ type: "INCREMENT" })
          }
        >
          +
        </button>
      </div>
    </div>
  );
}

export default Counter;