import { useState } from 'react';

const App = () => {
  const [counter, setCounter] = useState<number>(0);
  const handleIncrement = () => {
    setCounter((counter) => counter + 1);
  };
  const handleDecrement = () => {
    setCounter((counter) => counter - 1);
  };
  const handleReset = () => {
    setCounter((counter) => 0);
  };
  return (
    <div className="w-1/2 flex justify-center  h-[100vh] border-2">
      <div>
        <h1 className="font-extrabold text-6xl text-center">Counter App</h1>
        <div className="h-[200px] w-[200px] bg-gray-300 flex justify-center items-center text-8xl">
          {counter}
        </div>
        <div className="flex justify-center items-center border-2">
          <button
            className="bg-green-300 p-2 m-2 font-bold"
            onClick={handleIncrement}
          >
            Increment
          </button>
          <button
            className="bg-red-400 p-2 m-2 font-bold"
            onClick={handleDecrement}
          >
            Decrement
          </button>
          <button
            className="bg-yellow-200 p-2 m-2 font-bold w-[8rem]"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
export default App;
