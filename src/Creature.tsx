import { useEffect, useRef, useState } from "react";

type Mood = "idle" | "happy" | "angry" | "sleepy";

export function Creature() {
  const [mood, setMood] = useState<Mood>("idle");
  const [pokeCount, setPokeCount] = useState(0);
  const [isPressed, setIsPressed] = useState(false);

  const sleepTimer = useRef<number | null>(null);

  const resetSleepTimer = () => {
    if (sleepTimer.current) {
      window.clearTimeout(sleepTimer.current);
    }

    setMood((current) => (current === "sleepy" ? "idle" : current));

    sleepTimer.current = window.setTimeout(() => {
      setMood("sleepy");
    }, 12000);
  };

  useEffect(() => {
    resetSleepTimer();

    return () => {
      if (sleepTimer.current) {
        window.clearTimeout(sleepTimer.current);
      }
    };
  }, []);

  const handlePoke = () => {
    resetSleepTimer();

    const nextCount = pokeCount + 1;
    setPokeCount(nextCount);

    if (nextCount >= 6) {
      setMood("angry");

      window.setTimeout(() => {
        setMood("idle");
        setPokeCount(0);
      }, 2500);

      return;
    }

    setMood("happy");

    window.setTimeout(() => {
      setMood("idle");
    }, 500);
  };

  const getEyes = () => {
    switch (mood) {
      case "happy":
        return (
          <>
            <span className="eye happy-eye left" />
            <span className="eye happy-eye right" />
          </>
        );

      case "angry":
        return (
          <>
            <span className="eye angry-eye left" />
            <span className="eye angry-eye right" />
          </>
        );

      case "sleepy":
        return (
          <>
            <span className="eye sleepy-eye left" />
            <span className="eye sleepy-eye right" />
          </>
        );

      default:
        return (
          <>
            <span className="eye left" />
            <span className="eye right" />
          </>
        );
    }
  };

  const creatureStyle = {
    transform: [
      `scaleX(${isPressed ? 1.28 : 1})`,
      `scaleY(${isPressed ? 0.72 : 1})`,
      mood === "angry" ? "rotate(-1deg)" : "rotate(0deg)",
      mood === "sleepy" ? "translateY(2px)" : "translateY(0)",
    ].join(" "),
  };

  return (
    <div className="playground">
      <div
        className={`creature ${mood}`}
        style={creatureStyle}
        onPointerDown={() => {
          resetSleepTimer();
          setIsPressed(true);
        }}
        onPointerUp={() => {
          setIsPressed(false);
          handlePoke();
        }}
        onPointerCancel={() => {
          setIsPressed(false);
        }}
        onPointerLeave={() => {
          setIsPressed(false);
        }}
      >
        <div className="face">{getEyes()}</div>

        {mood === "angry" && (
          <span className="speech">...</span>
        )}

        {mood === "sleepy" && (
          <span className="zzz">z</span>
        )}
      </div>

      <div className="hint">
        {mood === "angry"
          ? "말랑이가 삐졌습니다."
          : mood === "sleepy"
          ? "말랑이가 잠들었습니다."
          : "만져보세요"}
      </div>
    </div>
  );
}
