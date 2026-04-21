import { useState, useRef } from "react";

export function useTypingTest(prompt) {
  const [input, setInput] = useState("");
  const [wpm, setWpm] = useState(null);

  const startTimeRef = useRef(null);

  function handleChange(value) {
    if (startTimeRef.current === null && value.length > 0) {
      startTimeRef.current = Date.now();
    }

    setInput(value);

    if (value === prompt) {
      const end = Date.now();
      const timeMinutes = (end - startTimeRef.current) / 1000 / 60;

      const words = prompt.split(" ").length;
      const calculatedWpm = Math.round(words / timeMinutes);

      setWpm(calculatedWpm);
    }
  }

  function reset() {
    setInput("");
    setWpm(null);
    startTimeRef.current = null;
  }

  return { input, wpm, handleChange, reset };
}
