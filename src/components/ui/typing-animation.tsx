"use client";

import { useState, useEffect, useRef } from "react";

const skills = [
  "HTML", "CSS", "JavaScript", "React", "Node.js", "AI", "Web3", "Python", "Next.js", "GraphQL"
];

const TypingAnimation = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const typingRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % skills.length;
      const fullText = skills[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);
  
  useEffect(() => {
    if (typingRef.current) {
        typingRef.current.style.width = `${text.length + 1}ch`;
    }
  }, [text]);


  return (
    <span className="relative">
      <span ref={typingRef} className="pr-1">{text}</span>
      <span className="animate-pulse">|</span>
    </span>
  );
};

export default TypingAnimation;
