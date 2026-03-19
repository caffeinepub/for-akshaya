import { useCallback, useEffect, useRef, useState } from "react";
import { PasswordScreen } from "./components/PasswordScreen";

/* ============================================================
   FLOATING HEARTS COMPONENT
   ============================================================ */
interface Heart {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

function FloatingHearts({ count = 8 }: { count?: number }) {
  const hearts = Array.from(
    { length: count },
    (_, i): Heart => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      size: 14 + Math.random() * 20,
      duration: 8 + Math.random() * 8,
      delay: Math.random() * 6,
      opacity: 0.3 + Math.random() * 0.5,
    }),
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {hearts.map((h) => (
        <div
          key={h.id}
          className="floating-heart"
          style={{
            left: h.left,
            bottom: "5%",
            fontSize: `${h.size}px`,
            opacity: h.opacity,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          💗
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   BURST HEARTS (for YES button)
   ============================================================ */
function BurstHearts({ active }: { active: boolean }) {
  if (!active) return null;
  const hearts = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * 360;
    const dist = 80 + Math.random() * 120;
    const tx = `${Math.cos((angle * Math.PI) / 180) * dist}px`;
    const ty = `${Math.sin((angle * Math.PI) / 180) * dist}px`;
    return { i, tx, ty };
  });
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {hearts.map(({ i, tx, ty }) => (
        <div
          key={`burst-${i}`}
          style={
            {
              position: "absolute",
              fontSize: `${12 + Math.random() * 16}px`,
              animation: "burstHeart 1.2s ease-out forwards",
              animationDelay: `${Math.random() * 0.3}s`,
              ["--tx" as string]: tx,
              ["--ty" as string]: ty,
            } as React.CSSProperties
          }
        >
          💖
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   STARFIELD
   ============================================================ */
function Starfield() {
  return <div className="starfield" />;
}

/* ============================================================
   NEXT BUTTON
   ============================================================ */
function NextButton({
  onClick,
  label = "Continue…",
}: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      className="btn-glow"
      onClick={onClick}
      data-ocid="story.primary_button"
      style={{ marginTop: "2rem" }}
    >
      {label}
    </button>
  );
}

/* ============================================================
   WORD-BY-WORD REVEAL HOOK
   ============================================================ */
function useWordReveal(lines: string[], delayBetweenLines = 1800) {
  const [revealed, setRevealed] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setRevealed([]);
    setDone(false);
    let cancelled = false;

    const reveal = async () => {
      for (let i = 0; i < lines.length; i++) {
        if (cancelled) return;
        await new Promise((r) =>
          setTimeout(r, i === 0 ? 600 : delayBetweenLines),
        );
        if (cancelled) return;
        setRevealed((prev) => [...prev, i]);
      }
      await new Promise((r) => setTimeout(r, 800));
      if (!cancelled) setDone(true);
    };

    reveal();
    return () => {
      cancelled = true;
    };
  }, [lines.length, delayBetweenLines]);

  return { revealed, done };
}

/* ============================================================
   SCENE 0: OPENING
   ============================================================ */
function SceneOpening({ onNext }: { onNext: () => void }) {
  const [phase, setPhase] = useState<"black" | "heartbeat" | "text" | "button">(
    "black",
  );
  const [textIndex, setTextIndex] = useState(-1);

  const lines = [
    "Not every moment changes your life…",
    "But one did…",
    "July 29, 2025 ❤️",
  ];

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("heartbeat"), 2000);
    const t2 = setTimeout(() => {
      setPhase("text");
      setTextIndex(0);
    }, 3200);
    const t3 = setTimeout(() => setTextIndex(1), 5800);
    const t4 = setTimeout(() => setTextIndex(2), 8400);
    const t5 = setTimeout(() => setPhase("button"), 10800);
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, []);

  return (
    <div
      className="scene scene-dark"
      style={{
        background:
          phase === "button" || phase === "text"
            ? "radial-gradient(ellipse at center, rgba(255,111,163,0.14) 0%, rgba(59,42,110,0.1) 40%, #070914 70%)"
            : "#070914",
        transition: "background 2s ease",
      }}
    >
      {(phase === "heartbeat" || phase === "text" || phase === "button") && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            animation: "heartbeatBg 1.5s ease-in-out infinite",
          }}
        />
      )}
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        {lines.map((line, i) => (
          <p
            key={line}
            className="font-playfair"
            style={{
              fontSize:
                i === 2
                  ? "clamp(1.8rem, 5vw, 3rem)"
                  : "clamp(1.3rem, 3.5vw, 2rem)",
              color: i === 2 ? "var(--pink)" : "var(--text-off-white)",
              marginBottom: "1rem",
              textShadow:
                i === 2
                  ? "0 0 25px rgba(255,111,163,0.6)"
                  : "0 0 15px rgba(255,255,255,0.2)",
              opacity: textIndex >= i ? 1 : 0,
              transform: textIndex >= i ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 1s ease, transform 1s ease",
              letterSpacing: "0.03em",
            }}
          >
            {line}
          </p>
        ))}
        {phase === "button" && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "1.5rem",
            }}
          >
            <NextButton onClick={onNext} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 1: WHATSAPP CHAT
   ============================================================ */
type ChatMsg = {
  id: number;
  text: string;
  time: string;
  seen: boolean;
  strike?: boolean;
};

function SceneChat({ onNext }: { onNext: () => void }) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const getTime = () => {
      const now = new Date();
      return `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
    };
    let id = 1;
    let cancelled = false;

    const addMsg = (text: string, delay: number, strike?: boolean) =>
      new Promise<void>((resolve) => {
        setTimeout(() => {
          if (cancelled) return;
          setTyping(false);
          setMessages((prev) => [
            ...prev,
            { id: id++, text, time: getTime(), seen: false, strike },
          ]);
          setTimeout(() => {
            if (!cancelled)
              setMessages((prev) =>
                prev.map((m) => (m.id === id - 1 ? { ...m, seen: true } : m)),
              );
          }, 800);
          resolve();
        }, delay);
      });

    const showTyping = (duration: number) =>
      new Promise<void>((resolve) => {
        setTyping(true);
        setTimeout(() => {
          if (!cancelled) {
            setTyping(false);
          }
          resolve();
        }, duration);
      });

    const run = async () => {
      await showTyping(1200);
      await addMsg("Hey Aksha…", 100, true);
      await new Promise((r) => setTimeout(r, 600));
      setMessages((prev) =>
        prev.map((m) => (m.text === "Hey Aksha…" ? { ...m, strike: true } : m)),
      );
      await showTyping(900);
      await addMsg("Hey Akshaya… 😊", 100);
      await showTyping(1500);
      await addMsg("I wanted to say something…", 100);
      await showTyping(2200);
      await addMsg("I don't know how to say this properly…", 100);
      await showTyping(1000);
      await addMsg("Since July 29, 2025 ❤️…", 100);
      await showTyping(1400);
      await addMsg("Something feels different…", 100);
      await showTyping(1800);
      await addMsg("You feel different… 💖", 100);
      if (!cancelled) setDone(true);
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll-only effect
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  return (
    <div
      className="scene"
      style={{
        background: "#070914",
        padding: 0,
        justifyContent: "flex-start",
      }}
    >
      <div className="whatsapp-container">
        <div className="whatsapp-header">
          <div className="whatsapp-avatar">💝</div>
          <div>
            <div
              style={{ color: "white", fontWeight: 600, fontSize: "0.95rem" }}
            >
              You ❤️
            </div>
            <div
              style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.75rem" }}
            >
              online
            </div>
          </div>
        </div>
        <div className="whatsapp-wallpaper" ref={scrollRef}>
          {messages.map((msg) => (
            <div key={msg.id} className="chat-bubble">
              <span
                style={{
                  textDecoration: msg.strike ? "line-through" : "none",
                  opacity: msg.strike ? 0.5 : 1,
                }}
              >
                {msg.text}
              </span>
              <div className="chat-bubble-meta">
                <span>{msg.time}</span>
                <span
                  style={{
                    color: msg.seen ? "#53BDEB" : "rgba(255,255,255,0.5)",
                  }}
                >
                  {msg.seen ? "✓✓" : "✓"}
                </span>
              </div>
            </div>
          ))}
          {typing && (
            <div className="typing-indicator">
              <div className="typing-dot" />
              <div className="typing-dot" />
              <div className="typing-dot" />
            </div>
          )}
        </div>
        <div className="whatsapp-footer">
          {done && (
            <button
              type="button"
              className="btn-glow"
              style={{
                fontSize: "0.85rem",
                padding: "0.5rem 1.5rem",
                animation: "fadeIn 0.6s ease-out",
              }}
              onClick={onNext}
              data-ocid="story.primary_button"
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 2: THOUGHT MODE
   ============================================================ */
function SceneThoughts({ onNext }: { onNext: () => void }) {
  const thoughts = [
    "I didn't choose this…",
    "It just happened…",
    "You became important…",
    "Without me realizing it ❤️",
  ];
  const { revealed, done } = useWordReveal(thoughts, 1600);

  return (
    <div
      className="scene"
      style={{
        background: "#070914",
        backdropFilter: "blur(8px)",
      }}
    >
      <FloatingHearts count={7} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(7,9,20,0.75)",
          backdropFilter: "blur(8px)",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "2rem",
        }}
      >
        {thoughts.map((t, i) => (
          <p
            key={t}
            className="font-playfair"
            style={{
              fontSize: "clamp(1.2rem, 3.5vw, 1.9rem)",
              fontStyle: "italic",
              color:
                i === thoughts.length - 1
                  ? "var(--pink-light)"
                  : "var(--text-off-white)",
              marginBottom: "1.2rem",
              textShadow: "0 0 20px rgba(255,111,163,0.3)",
              opacity: revealed.includes(i) ? 1 : 0,
              transform: revealed.includes(i)
                ? "translateY(0)"
                : "translateY(16px)",
              transition: "opacity 1s ease, transform 1s ease",
            }}
          >
            {t}
          </p>
        ))}
        {done && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "1.5rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 3: TIME FREEZE + HEARTBEAT
   ============================================================ */
function SceneTimeFreeze({ onNext }: { onNext: () => void }) {
  const [showSecond, setShowSecond] = useState(false);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowSecond(true), 2500);
    const t2 = setTimeout(() => setShowBtn(true), 5000);
    return () => [t1, t2].forEach(clearTimeout);
  }, []);

  return (
    <div
      className="scene"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(180,30,30,0.15) 0%, #070914 65%)",
        animation: "heartbeatBg 1.5s ease-in-out infinite",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          border: "2px solid rgba(255,111,163,0.2)",
          animation: "heartbeatBg 1.5s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        <p
          className="font-playfair"
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            color: "var(--text-off-white)",
            marginBottom: "1rem",
            animation: "fadeIn 1s ease-out forwards",
            textShadow: "0 0 20px rgba(255,255,255,0.2)",
          }}
        >
          That one moment…
        </p>
        {showSecond && (
          <p
            className="font-playfair"
            style={{
              fontSize: "clamp(1.3rem, 3.5vw, 2.2rem)",
              color: "var(--pink-light)",
              animation: "fadeIn 1s ease-out forwards",
              textShadow: "0 0 25px rgba(255,111,163,0.6)",
              fontStyle: "italic",
            }}
          >
            Felt like time stopped…
          </p>
        )}
        {showBtn && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "2rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 4: EYE CONTACT
   ============================================================ */
function SceneEyeContact({ onNext }: { onNext: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1500);
    const t2 = setTimeout(() => setPhase(2), 3800);
    const t3 = setTimeout(() => setPhase(3), 6500);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  const sparkles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    top: `${10 + Math.random() * 80}%`,
    left: `${5 + Math.random() * 90}%`,
    delay: `${Math.random() * 2}s`,
    duration: `${1 + Math.random() * 2}s`,
  }));

  return (
    <div
      className="scene"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(59,42,110,0.3) 0%, #070914 70%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          animation: "zoomIn 3s ease-out forwards",
          background:
            "radial-gradient(ellipse at center, rgba(255,111,163,0.08) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />
      {sparkles.map((s) => (
        <div
          key={`sparkle-${s.id}`}
          style={{
            position: "absolute",
            top: s.top,
            left: s.left,
            fontSize: "1.2rem",
            animation: `sparkle ${s.duration} ease-in-out infinite`,
            animationDelay: s.delay,
            pointerEvents: "none",
          }}
        >
          ✨
        </div>
      ))}
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        <p
          className="font-playfair"
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2.6rem)",
            color: "var(--text-off-white)",
            marginBottom: "1rem",
            opacity: phase >= 1 ? 1 : 0,
            transform: phase >= 1 ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 1.2s ease, transform 1.2s ease",
            textShadow: "0 0 20px rgba(255,255,255,0.2)",
          }}
        >
          Do you remember…
        </p>
        {phase >= 2 && (
          <p
            className="font-playfair"
            style={{
              fontSize: "clamp(1.3rem, 3.5vw, 2.2rem)",
              color: "var(--pink-light)",
              animation: "fadeIn 1.2s ease-out forwards",
              textShadow: "0 0 25px rgba(255,155,195,0.6)",
            }}
          >
            The first time our eyes met? ✨
          </p>
        )}
        {phase >= 3 && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "2rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 5: DAY → NIGHT TRANSITION
   ============================================================ */
function SceneDayNight({ onNext }: { onNext: () => void }) {
  const [bgPhase, setBgPhase] = useState(0);
  const [textPhase, setTextPhase] = useState(0);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setBgPhase(1), 2000);
    const t2 = setTimeout(() => setBgPhase(2), 4000);
    const t3 = setTimeout(() => setTextPhase(1), 1000);
    const t4 = setTimeout(() => setTextPhase(2), 3500);
    const t5 = setTimeout(() => setShowBtn(true), 5500);
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, []);

  const bgs = [
    "linear-gradient(180deg, #FF9A3C 0%, #FFD580 100%)",
    "linear-gradient(180deg, #FF6B6B 0%, #C0392B 50%, #6C3483 100%)",
    "linear-gradient(180deg, #0C1020 0%, #1B2A52 100%)",
  ];

  return (
    <div
      className="scene"
      style={{
        background: bgs[bgPhase],
        transition: "background 2s ease",
      }}
    >
      {bgPhase === 2 && <Starfield />}
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        <p
          className="font-playfair"
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            color: bgPhase === 0 ? "#3d1c00" : "var(--text-off-white)",
            marginBottom: "1rem",
            opacity: textPhase >= 1 ? 1 : 0,
            transform: textPhase >= 1 ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 1.2s ease, transform 1.2s ease, color 2s ease",
            textShadow: "0 0 20px rgba(0,0,0,0.3)",
          }}
        >
          From that day…
        </p>
        {textPhase >= 2 && (
          <p
            className="font-playfair"
            style={{
              fontSize: "clamp(1.3rem, 3.5vw, 2.2rem)",
              color: bgPhase === 2 ? "var(--pink-light)" : "#fff",
              animation: "fadeIn 1.2s ease-out forwards",
              fontStyle: "italic",
              textShadow: "0 0 20px rgba(255,111,163,0.4)",
            }}
          >
            My world started changing…
          </p>
        )}
        {showBtn && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "2rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 6: LOVE PROGRESS BAR
   ============================================================ */
function SceneProgress({ onNext }: { onNext: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const milestones = [
    "July 29",
    "First glance",
    "Heart skipped",
    "Everything changed",
    "You matter",
    "Complete ❤️",
  ];

  useEffect(() => {
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setProgress(step * 20);
      if (step >= 5) {
        clearInterval(interval);
        setTimeout(() => {
          setProgress(100);
          setTimeout(() => setDone(true), 800);
        }, 600);
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  const activeIdx = Math.floor(progress / 20);

  return (
    <div
      className="scene"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(59,42,110,0.25) 0%, #070914 70%)",
      }}
    >
      <Starfield />
      <div
        className="glass-card"
        style={{
          width: "90%",
          maxWidth: "550px",
          padding: "2.5rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        <h2
          className="font-playfair"
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2.2rem)",
            color: "var(--pink)",
            textAlign: "center",
            marginBottom: "2rem",
            textShadow: "0 0 20px rgba(255,111,163,0.5)",
          }}
        >
          Story Progress ❤️
        </h2>
        <div
          style={{
            fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
            fontFamily: "'Playfair Display', serif",
            color: "var(--pink)",
            textAlign: "center",
            marginBottom: "1.5rem",
            textShadow: "0 0 30px rgba(255,111,163,0.7)",
            fontWeight: 700,
          }}
        >
          {progress}%
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "0.75rem",
          }}
        >
          {milestones.map((m, i) => (
            <div
              key={m}
              style={{
                fontSize: "clamp(0.5rem, 1.5vw, 0.65rem)",
                color: i <= activeIdx ? "var(--pink)" : "var(--text-muted)",
                textAlign: "center",
                transition: "color 0.5s ease",
                maxWidth: "60px",
                lineHeight: 1.2,
              }}
            >
              {m}
            </div>
          ))}
        </div>
        {done && (
          <div
            style={{
              textAlign: "center",
              marginTop: "2rem",
              animation: "fadeIn 0.8s ease-out",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 7: INTERACTIVE LOVE GAME
   ============================================================ */
function SceneLoveGame({ onNext }: { onNext: () => void }) {
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ top: "60%", left: "60%" });
  const [yesClicked, setYesClicked] = useState(false);
  const [burstActive, setBurstActive] = useState(false);

  const noMessages = [
    "",
    "Try again 😄",
    "You sure? 😂",
    "I'll wait ❤️",
    "My answer won't change… It's always you ❤️",
  ];

  const escapNo = useCallback(() => {
    const newTop = `${10 + Math.random() * 75}%`;
    const newLeft = `${5 + Math.random() * 80}%`;
    setNoPos({ top: newTop, left: newLeft });
    setNoCount((c) => Math.min(c + 1, noMessages.length - 1));
  }, []);

  const handleYes = useCallback(() => {
    setYesClicked(true);
    setBurstActive(true);
    setTimeout(() => onNext(), 3000);
  }, [onNext]);

  return (
    <div
      className="scene"
      style={{
        background: yesClicked
          ? "radial-gradient(ellipse at center, rgba(255,111,163,0.35) 0%, rgba(59,42,110,0.2) 50%, #070914 70%)"
          : "radial-gradient(ellipse at center, rgba(59,42,110,0.2) 0%, #070914 70%)",
        transition: "background 0.8s ease",
      }}
    >
      <FloatingHearts count={5} />
      <BurstHearts active={burstActive} />
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        {!yesClicked ? (
          <>
            <h2
              className="font-playfair"
              style={{
                fontSize: "clamp(1.4rem, 4vw, 2.4rem)",
                color: "var(--text-off-white)",
                marginBottom: "3rem",
                lineHeight: 1.4,
                textShadow: "0 0 20px rgba(255,255,255,0.15)",
                animation: "fadeIn 0.8s ease-out",
              }}
            >
              Akshaya… will you be part of my story? 💕
            </h2>
            <button
              type="button"
              className="btn-glow"
              onClick={handleYes}
              data-ocid="game.primary_button"
              style={{ fontSize: "1.1rem", padding: "0.85rem 2.8rem" }}
            >
              YES 💖
            </button>
            {noCount > 0 && (
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.9rem",
                  marginTop: "1.5rem",
                  animation: "fadeIn 0.4s ease-out",
                }}
              >
                {noMessages[noCount]}
              </p>
            )}
            <button
              type="button"
              onClick={escapNo}
              onMouseEnter={escapNo}
              data-ocid="game.secondary_button"
              style={{
                position: "fixed",
                top: noPos.top,
                left: noPos.left,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "var(--text-muted)",
                padding: "0.6rem 1.5rem",
                borderRadius: "50px",
                cursor: "pointer",
                fontSize: "0.95rem",
                transition: "top 0.2s ease, left 0.2s ease",
                zIndex: 10,
              }}
            >
              NO 😅
            </button>
          </>
        ) : (
          <div style={{ animation: "fadeIn 1s ease-out" }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>💖</div>
            <p
              className="font-playfair"
              style={{
                fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                color: "var(--pink-light)",
                textShadow: "0 0 30px rgba(255,155,195,0.7)",
                lineHeight: 1.4,
              }}
            >
              You just made my world brighter ❤️
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 8: HEARTBEAT SYNC
   ============================================================ */
function SceneHeartbeatSync({ onNext }: { onNext: () => void }) {
  const [showSecond, setShowSecond] = useState(false);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowSecond(true), 2500);
    const t2 = setTimeout(() => setShowBtn(true), 5000);
    return () => [t1, t2].forEach(clearTimeout);
  }, []);

  return (
    <div
      className="scene"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(255,60,100,0.18) 0%, rgba(59,42,110,0.15) 40%, #070914 70%)",
        animation: "heartbeatBg 1.5s ease-in-out infinite",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "200px",
          height: "200px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "heartbeat 1.5s ease-in-out infinite",
          userSelect: "none",
        }}
      >
        💗
      </div>
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        <p
          className="font-playfair"
          style={{
            fontSize: "clamp(1.3rem, 3.5vw, 2.2rem)",
            color: "var(--text-off-white)",
            marginBottom: "1rem",
            animation: "fadeIn 1s ease-out",
            textShadow: "0 0 20px rgba(255,255,255,0.2)",
          }}
        >
          My heart feels different…
        </p>
        {showSecond && (
          <p
            className="font-playfair"
            style={{
              fontSize: "clamp(1.2rem, 3.5vw, 2rem)",
              color: "var(--pink)",
              animation: "fadeIn 1s ease-out forwards",
              textShadow: "0 0 25px rgba(255,111,163,0.6)",
              fontStyle: "italic",
            }}
          >
            When it&apos;s about you 💖
          </p>
        )}
        {showBtn && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "2rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 9: SECRET MESSAGE
   ============================================================ */
function SceneSecret({ onNext }: { onNext: () => void }) {
  const [revealed, setRevealed] = useState(false);
  const [showBtn, setShowBtn] = useState(false);

  const reveal = useCallback(() => {
    if (!revealed) {
      setRevealed(true);
      setTimeout(() => setShowBtn(true), 2500);
    }
  }, [revealed]);

  useEffect(() => {
    const t = setTimeout(reveal, 4000);
    return () => clearTimeout(t);
  }, [reveal]);

  return (
    <div
      className="scene"
      style={{ background: "#050710" }}
      onClick={reveal}
      onKeyDown={(e) => e.key === "Enter" && reveal()}
    >
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        {!revealed ? (
          <p
            className="font-playfair"
            style={{
              fontSize: "2rem",
              color: "rgba(255,255,255,0.2)",
              animation: "blink 2s step-start infinite",
              letterSpacing: "0.5em",
            }}
          >
            ...
          </p>
        ) : (
          <>
            <p
              className="font-playfair"
              style={{
                fontSize: "clamp(1rem, 3vw, 1.5rem)",
                fontStyle: "italic",
                color: "var(--text-off-white)",
                marginBottom: "1.2rem",
                opacity: 0,
                animation: "fadeInSlow 2s ease-out 0.2s forwards",
                textShadow: "0 0 20px rgba(255,111,163,0.3)",
                letterSpacing: "0.02em",
              }}
            >
              I didn&apos;t make this for fun…
            </p>
            <p
              className="font-playfair"
              style={{
                fontSize: "clamp(1rem, 3vw, 1.5rem)",
                fontStyle: "italic",
                color: "var(--pink-light)",
                opacity: 0,
                animation: "fadeInSlow 2s ease-out 1.2s forwards",
                textShadow: "0 0 25px rgba(255,155,195,0.5)",
              }}
            >
              I made this only for you ❤️
            </p>
          </>
        )}
        {showBtn && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "2.5rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 10: TIME MAGIC
   ============================================================ */
function SceneTimeMagic({ onNext }: { onNext: () => void }) {
  const targetDays = Math.floor(
    (Date.now() - new Date("2025-07-29").getTime()) / (1000 * 60 * 60 * 24),
  );
  const [count, setCount] = useState(0);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = targetDays / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= targetDays) {
        setCount(targetDays);
        clearInterval(interval);
        setTimeout(() => setShowBtn(true), 600);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [targetDays]);

  return (
    <div
      className="scene"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(59,42,110,0.3) 0%, #070914 70%)",
      }}
    >
      <Starfield />
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        <p
          style={{
            fontSize: "clamp(0.9rem, 2.5vw, 1.1rem)",
            color: "var(--text-muted)",
            marginBottom: "0.5rem",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            animation: "fadeIn 1s ease-out",
          }}
        >
          It&apos;s been
        </p>
        <div
          style={{
            fontSize: "clamp(4rem, 15vw, 8rem)",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            color: "var(--pink)",
            textShadow:
              "0 0 40px rgba(255,111,163,0.7), 0 0 80px rgba(255,111,163,0.3)",
            lineHeight: 1,
            marginBottom: "0.5rem",
            animation: "countTick 0.15s ease-out",
          }}
        >
          {count}
        </div>
        <p
          className="font-playfair"
          style={{
            fontSize: "clamp(1rem, 3vw, 1.5rem)",
            color: "var(--text-off-white)",
            animation: "fadeIn 1s ease-out 0.5s both",
            fontStyle: "italic",
            textShadow: "0 0 15px rgba(255,255,255,0.2)",
          }}
        >
          days since July 29, 2025 ❤️
        </p>
        {showBtn && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "2rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 11: FINAL BUILD-UP
   ============================================================ */
function SceneBuildUp({ onNext }: { onNext: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => setPhase(2), 3000);
    const t3 = setTimeout(() => setPhase(3), 6500);
    const t4 = setTimeout(() => onNext(), 12000);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [onNext]);

  return (
    <div
      className="scene"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(180,30,30,0.1) 0%, #070914 65%)",
        animation: "heartbeatBg 2s ease-in-out infinite",
      }}
    >
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        <p
          className="font-playfair"
          style={{
            fontSize: "clamp(1.3rem, 3.5vw, 2.2rem)",
            color: "var(--text-off-white)",
            marginBottom: "1.5rem",
            opacity: phase >= 1 ? 1 : 0,
            transform: phase >= 1 ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 1.2s ease, transform 1.2s ease",
            textShadow: "0 0 20px rgba(255,255,255,0.15)",
          }}
        >
          I don&apos;t want to rush this…
        </p>
        {phase >= 2 && (
          <p
            className="font-playfair"
            style={{
              fontSize: "clamp(1.3rem, 3.5vw, 2.2rem)",
              color: "var(--pink-light)",
              marginBottom: "1.5rem",
              animation: "fadeIn 1.2s ease-out forwards",
              textShadow: "0 0 20px rgba(255,155,195,0.4)",
            }}
          >
            I just have one question… 💭
          </p>
        )}
        {phase >= 3 && (
          <p
            style={{
              fontSize: "2rem",
              color: "rgba(255,111,163,0.7)",
              animation: "blink 1s step-start infinite",
              letterSpacing: "0.4em",
            }}
          >
            ...
          </p>
        )}
        {phase >= 3 && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "2rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 12: FINAL CONFESSION
   ============================================================ */
function SceneConfession({ onNext }: { onNext: () => void }) {
  const lines = [
    "It all started on July 29, 2025…",
    "And I don't want it to end, Akshaya 💖",
    "Out of all days…",
    "That day chose me to find you ❤️",
  ];
  const { revealed, done } = useWordReveal(lines, 2200);

  return (
    <div className="scene scene-confession-bg">
      <FloatingHearts count={12} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(7,9,20,0.4)",
          zIndex: 0,
        }}
      />
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
          maxWidth: "600px",
        }}
      >
        {lines.map((line, i) => (
          <p
            key={line}
            className="font-playfair"
            style={{
              fontSize:
                i === 1 || i === 3
                  ? "clamp(1.3rem, 3.5vw, 2.1rem)"
                  : "clamp(1.1rem, 3vw, 1.8rem)",
              color:
                i % 2 === 0 ? "var(--text-off-white)" : "var(--pink-light)",
              marginBottom: "1.2rem",
              fontStyle: i % 2 !== 0 ? "italic" : "normal",
              textShadow:
                i % 2 !== 0
                  ? "0 0 25px rgba(255,155,195,0.6)"
                  : "0 0 15px rgba(255,255,255,0.2)",
              opacity: revealed.includes(i) ? 1 : 0,
              transform: revealed.includes(i)
                ? "translateY(0)"
                : "translateY(16px)",
              transition: "opacity 1.2s ease, transform 1.2s ease",
              lineHeight: 1.5,
            }}
          >
            {line}
          </p>
        ))}
        {done && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "1.5rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 13: FINAL SURPRISE
   ============================================================ */
function SceneSurprise({ onNext }: { onNext: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 3000);
    const t2 = setTimeout(() => setPhase(2), 5500);
    const t3 = setTimeout(() => setPhase(3), 7000);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  return (
    <div
      className="scene"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(255,111,163,0.12) 0%, rgba(27,42,82,0.2) 50%, #070914 75%)",
      }}
    >
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        <p
          className="font-playfair"
          style={{
            fontSize: "clamp(1.1rem, 3vw, 1.8rem)",
            fontStyle: "italic",
            color: "var(--text-off-white)",
            marginBottom: "1.2rem",
            opacity: phase >= 1 ? 1 : 0,
            transition: "opacity 2s ease",
            textShadow: "0 0 20px rgba(255,255,255,0.2)",
          }}
        >
          Even if this is just a website…
        </p>
        <p
          className="font-playfair"
          style={{
            fontSize: "clamp(1.3rem, 3.5vw, 2.2rem)",
            color: "var(--pink-light)",
            opacity: phase >= 2 ? 1 : 0,
            transition: "opacity 2s ease",
            textShadow: "0 0 30px rgba(255,155,195,0.6)",
            fontWeight: 600,
          }}
        >
          My feelings are real ❤️
        </p>
        {phase >= 3 && (
          <div
            style={{
              animation: "fadeIn 0.8s ease-out forwards",
              marginTop: "2rem",
            }}
          >
            <NextButton onClick={onNext} label="Next →" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE 14: ENDING
   ============================================================ */
function SceneEnding({ onReplay }: { onReplay: () => void }) {
  const [phase, setPhase] = useState(0);
  const [showReplay, setShowReplay] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => setPhase(2), 3000);
    const t3 = setTimeout(() => setShowReplay(true), 5500);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  return (
    <div
      className="scene"
      style={{
        background: "#030508",
        transition: "background 3s ease",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(255,111,163,0.06) 0%, transparent 60%)",
          animation: "heartbeatBg 3s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "2rem",
        }}
      >
        <p
          className="font-playfair"
          style={{
            fontSize: "clamp(1.3rem, 4vw, 2.4rem)",
            color: "var(--text-off-white)",
            marginBottom: "1.2rem",
            opacity: phase >= 1 ? 1 : 0,
            transform: phase >= 1 ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 1.5s ease, transform 1.5s ease",
            textShadow: "0 0 20px rgba(255,255,255,0.15)",
          }}
        >
          This wasn&apos;t just a story…
        </p>
        {phase >= 2 && (
          <p
            className="font-playfair"
            style={{
              fontSize: "clamp(1.2rem, 3.5vw, 2.1rem)",
              color: "var(--pink-light)",
              animation: "fadeIn 1.5s ease-out forwards",
              fontStyle: "italic",
              textShadow: "0 0 25px rgba(255,155,195,0.5)",
            }}
          >
            It was how I felt… 💖
          </p>
        )}
        {showReplay && (
          <div
            style={{
              animation: "fadeIn 1s ease-out forwards",
              marginTop: "3rem",
            }}
          >
            <button
              type="button"
              className="btn-glow"
              onClick={onReplay}
              data-ocid="story.primary_button"
              style={{ fontSize: "1rem", padding: "0.85rem 2rem" }}
            >
              💖 Replay from the beginning
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCENE PROGRESS INDICATOR
   ============================================================ */
function SceneIndicator({
  current,
  total,
}: { current: number; total: number }) {
  return (
    <div
      style={{
        position: "fixed",
        top: "1rem",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: "5px",
        zIndex: 100,
        pointerEvents: "none",
      }}
    >
      {Array.from({ length: total }, (_, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: stable positional indicators
          key={`dot-${i}`}
          style={{
            width: i === current ? "20px" : "6px",
            height: "6px",
            borderRadius: "50px",
            background: i <= current ? "var(--pink)" : "rgba(255,255,255,0.2)",
            transition: "all 0.4s ease",
            boxShadow: i === current ? "0 0 8px rgba(255,111,163,0.7)" : "none",
          }}
        />
      ))}
    </div>
  );
}

/* ============================================================
   MAIN APP
   ============================================================ */
export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [scene, setScene] = useState(0);
  const [key, setKey] = useState(0);

  const next = useCallback(() => {
    setScene((s) => s + 1);
    setKey((k) => k + 1);
  }, []);

  const replay = useCallback(() => {
    setScene(0);
    setKey((k) => k + 1);
  }, []);

  const renderScene = () => {
    switch (scene) {
      case 0:
        return <SceneOpening key={key} onNext={next} />;
      case 1:
        return <SceneChat key={key} onNext={next} />;
      case 2:
        return <SceneThoughts key={key} onNext={next} />;
      case 3:
        return <SceneTimeFreeze key={key} onNext={next} />;
      case 4:
        return <SceneEyeContact key={key} onNext={next} />;
      case 5:
        return <SceneDayNight key={key} onNext={next} />;
      case 6:
        return <SceneProgress key={key} onNext={next} />;
      case 7:
        return <SceneLoveGame key={key} onNext={next} />;
      case 8:
        return <SceneHeartbeatSync key={key} onNext={next} />;
      case 9:
        return <SceneSecret key={key} onNext={next} />;
      case 10:
        return <SceneTimeMagic key={key} onNext={next} />;
      case 11:
        return <SceneBuildUp key={key} onNext={next} />;
      case 12:
        return <SceneConfession key={key} onNext={next} />;
      case 13:
        return <SceneSurprise key={key} onNext={next} />;
      case 14:
        return <SceneEnding key={key} onReplay={replay} />;
      default:
        return <SceneEnding key={key} onReplay={replay} />;
    }
  };

  if (!isUnlocked) {
    return <PasswordScreen onUnlock={() => setIsUnlocked(true)} />;
  }

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        position: "relative",
        background: "#070914",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <Starfield />
      <SceneIndicator current={scene} total={15} />
      {renderScene()}
    </div>
  );
}
