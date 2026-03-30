import React, { useState, useRef } from 'react';

export default function Memory() {
  const [count, setCount] = useState(0);
  const useRefCount = useRef(0);

  // ✅ Ref for the input element
  const inputRef = useRef(null);

  const handleStateUpdate = () => {
    setCount(count + 1);
    console.log("State updated, component re-rendered:", count + 1);
  };

  const handleSecretClick = () => {
    useRefCount.current = useRefCount.current + 1;
    console.log("Ref updated without re-render:", useRefCount.current);
  };

  // ✅ Function to focus input
  const handleFocusInput = () => {
    inputRef.current.focus(); // auto-focus the input
  };

  return (
    <div>
      <div>
        <h1>useState</h1>
        <p>{count}</p>
        <button onClick={handleStateUpdate}>Update State</button>
      </div>

      <div>
        <h1>useRef</h1>
        <p>{useRefCount.current}</p>
        <button onClick={handleSecretClick}>Update useRef</button>
      </div>

    </div>
  );
}