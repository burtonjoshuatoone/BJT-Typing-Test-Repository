import { useEffect, useRef, useState } from "react";
import { useTypingTest } from "./TypeTest";
import { faker } from "@faker-js/faker";

export default function TypingSpeedTest() {
  const [prompt, setPrompt] = useState(
    "The world has turned and left me here, just where I was before you appeared, and in your place, an empty space has filled the void behind my brain",
  );

  const { input, wpm, handleChange, reset } = useTypingTest(prompt);

  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  function newRandomPrompt() {
    const sentence = faker.lorem.sentence();
    setPrompt(sentence);
    reset();
    textareaRef.current?.focus();
  }

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Typing Speed Test</h1>

      <p>
        <strong>Prompt:</strong> {prompt}
      </p>

      <textarea
        ref={textareaRef}
        rows={5}
        style={{ width: "100%", fontSize: "1.1rem" }}
        value={input}
        onChange={(e) => handleChange(e.target.value)}
      />

      <button onClick={reset}>Reset</button>
      <div></div>
      <button onClick={newRandomPrompt}>New Random Prompt</button>

      {wpm !== null && <h2>Your WPM: {wpm}</h2>}
    </div>
  );
}
