import { useState, useEffect } from "react";

const Typewriter = ({ texts = [], className = "", delayBetweenTexts = 1000, speed = 100 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!texts.length) return undefined;

    const currentFullText = texts[currentTextIndex % texts.length];
    let delay = isDeleting ? speed / 2 : speed;
    let nextAction;

    if (!isDeleting && displayText !== currentFullText) {
      nextAction = () => setDisplayText(currentFullText.slice(0, displayText.length + 1));
    } else if (!isDeleting && displayText === currentFullText) {
      delay = delayBetweenTexts;
      nextAction = () => setIsDeleting(true);
    } else if (isDeleting && displayText !== "") {
      nextAction = () => setDisplayText(currentFullText.slice(0, displayText.length - 1));
    } else {
      delay = 150;
      nextAction = () => {
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      };
    }

    const timer = setTimeout(nextAction, delay);
    return () => clearTimeout(timer);
  }, [texts, currentTextIndex, displayText, isDeleting, speed, delayBetweenTexts]);

  return (
    <p className={className}>
      <span>{displayText}</span>
      <span aria-hidden="true" className="animate-pulse ml-0.5">
        |
      </span>
    </p>
  );
};

export default Typewriter;
