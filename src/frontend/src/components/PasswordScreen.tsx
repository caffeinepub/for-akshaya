import { useEffect, useRef, useState } from "react";

interface Props {
  onUnlock: () => void;
}

const WRONG_MESSAGES = [
  "That's not quite right… but I'll wait 💕",
  "Try again… I know you'll get it 😄",
  "Almost… just a little closer ❤️",
  "I'll give you a hint… it's our names 💖",
  "Still waiting for you… 🌸",
  "So close… keep trying 💗",
];

function FloatingHeart({
  left,
  size,
  duration,
  delay,
  opacity,
}: {
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        bottom: "5%",
        fontSize: `${size}px`,
        opacity,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        animation: `floatUp ${duration}s ${delay}s linear infinite`,
        pointerEvents: "none",
      }}
    >
      💗
    </div>
  );
}

export function PasswordScreen({ onUnlock }: Props) {
  const [password, setPassword] = useState("");
  const [wrongIndex, setWrongIndex] = useState(0);
  const [wrongMsg, setWrongMsg] = useState("");
  const [shake, setShake] = useState(false);
  const [phase, setPhase] = useState<
    "input" | "unlocking" | "message1" | "message2"
  >("input");
  const [showMsg1, setShowMsg1] = useState(false);
  const [showMsg2, setShowMsg2] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const hearts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${5 + i * 8}%`,
    size: 14 + (i % 5) * 5,
    duration: 8 + (i % 4) * 3,
    delay: (i % 6) * 1.2,
    opacity: 0.25 + (i % 4) * 0.12,
  }));

  const handleSubmit = () => {
    if (password.toLowerCase().trim() === "akshayaashwin") {
      setPhase("unlocking");
      setTimeout(() => {
        setShowMsg1(true);
        setPhase("message1");
      }, 1200);
      setTimeout(() => {
        setShowMsg2(true);
        setPhase("message2");
      }, 3000);
      setTimeout(() => {
        onUnlock();
      }, 5500);
    } else {
      setWrongMsg(WRONG_MESSAGES[wrongIndex % WRONG_MESSAGES.length]);
      setWrongIndex((w) => w + 1);
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  if (phase === "unlocking" || phase === "message1" || phase === "message2") {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "linear-gradient(135deg, #fce4ec 0%, #f3e5f5 40%, #ede7f6 70%, #fce4ec 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          overflow: "hidden",
          fontFamily: "'Parisienne', 'Georgia', cursive",
        }}
      >
        <style>{`
          @keyframes heartBurst {
            0% { transform: scale(0) rotate(0deg); opacity: 1; }
            50% { transform: scale(1.5) rotate(180deg); opacity: 1; }
            100% { transform: scale(0.8) rotate(360deg); opacity: 0.8; }
          }
          @keyframes glowPulse {
            0%, 100% { text-shadow: 0 0 20px #f9a8d4, 0 0 40px #c4b5fd; }
            50% { text-shadow: 0 0 40px #f9a8d4, 0 0 80px #c4b5fd, 0 0 120px #fed7aa; }
          }
          @keyframes fadeSlideUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes floatUp {
            0% { transform: translateY(0) scale(1); opacity: var(--op, 0.5); }
            100% { transform: translateY(-110vh) scale(1.3); opacity: 0; }
          }
          @keyframes burstSpin {
            0% { transform: scale(0); opacity: 1; }
            60% { transform: scale(1.8); opacity: 1; }
            100% { transform: scale(1.4); opacity: 0.9; }
          }
        `}</style>

        {/* Floating hearts */}
        {hearts.map((h) => (
          <FloatingHeart key={h.id} {...h} />
        ))}

        {/* Central heart burst */}
        <div
          style={{
            animation: "burstSpin 1s ease-out forwards",
            fontSize: "80px",
            marginBottom: "24px",
          }}
        >
          💖
        </div>

        {showMsg1 && (
          <p
            style={{
              fontSize: "clamp(1.3rem, 5vw, 2rem)",
              color: "#9333ea",
              fontWeight: 700,
              textAlign: "center",
              padding: "0 24px",
              animation:
                "fadeSlideUp 0.8s ease forwards, glowPulse 2s ease infinite",
              letterSpacing: "0.01em",
              lineHeight: 1.5,
            }}
          >
            I knew it would be you… welcome ❤️
          </p>
        )}

        {showMsg2 && (
          <p
            style={{
              fontSize: "clamp(1rem, 4vw, 1.5rem)",
              color: "#be185d",
              fontWeight: 600,
              textAlign: "center",
              padding: "16px 24px 0",
              animation: "fadeSlideUp 0.8s ease forwards",
              lineHeight: 1.6,
              maxWidth: "480px",
            }}
          >
            You didn't just enter a password…
            <br />
            you unlocked my heart ❤️
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background:
          "linear-gradient(135deg, #fce4ec 0%, #f3e5f5 40%, #ede7f6 70%, #fce4ec 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        overflow: "hidden",
        fontFamily: "'Georgia', serif",
        padding: "24px",
      }}
    >
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0.4; }
          100% { transform: translateY(-110vh) scale(1.3); opacity: 0; }
        }
        @keyframes glowText {
          0%, 100% { text-shadow: 0 0 10px #f9a8d4, 0 0 20px #c4b5fd; }
          50% { text-shadow: 0 0 20px #f9a8d4, 0 0 40px #c4b5fd, 0 0 60px #fed7aa; }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          15% { transform: translateX(-10px); }
          30% { transform: translateX(10px); }
          45% { transform: translateX(-8px); }
          60% { transform: translateX(8px); }
          75% { transform: translateX(-4px); }
          90% { transform: translateX(4px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.15); }
          28% { transform: scale(1); }
          42% { transform: scale(1.1); }
          70% { transform: scale(1); }
        }
        .pw-input:focus {
          outline: none;
          box-shadow: 0 0 0 2px #f9a8d4, 0 0 20px #c4b5fd80;
        }
        .unlock-btn {
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .unlock-btn:hover {
          transform: scale(1.04);
          box-shadow: 0 0 20px #f9a8d480, 0 8px 30px #c4b5fd60;
        }
        .unlock-btn:active {
          transform: scale(0.97);
        }
      `}</style>

      {/* Floating hearts */}
      {hearts.map((h) => (
        <FloatingHeart key={h.id} {...h} />
      ))}

      {/* Card */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: "rgba(255,255,255,0.65)",
          backdropFilter: "blur(16px)",
          borderRadius: "28px",
          padding: "clamp(28px, 6vw, 52px) clamp(24px, 5vw, 48px)",
          maxWidth: "440px",
          width: "100%",
          boxShadow: "0 8px 40px #f9a8d440, 0 0 0 1px #c4b5fd30",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {/* Lock icon */}
        <div
          style={{
            fontSize: "52px",
            animation: "heartbeat 1.6s ease-in-out infinite",
          }}
        >
          🔐
        </div>

        <h1
          style={{
            fontSize: "clamp(1.3rem, 5vw, 1.8rem)",
            fontWeight: 700,
            textAlign: "center",
            color: "#9333ea",
            animation: "glowText 2.5s ease-in-out infinite",
            lineHeight: 1.4,
            margin: 0,
          }}
        >
          This is made only for you… 💖
        </h1>

        <p
          style={{
            fontSize: "clamp(0.95rem, 3vw, 1.1rem)",
            color: "#be185d",
            textAlign: "center",
            margin: 0,
            letterSpacing: "0.03em",
          }}
        >
          Unlock to enter 🔐
        </p>

        {/* Input */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            animation: shake ? "shake 0.6s ease" : "none",
          }}
        >
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "18px",
                pointerEvents: "none",
              }}
            >
              🔑
            </span>
            <input
              ref={inputRef}
              data-ocid="password.input"
              className="pw-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Enter the secret key 🔐"
              style={{
                width: "100%",
                padding: "14px 16px 14px 46px",
                borderRadius: "14px",
                border: "2px solid #f9a8d4",
                background: "rgba(255,255,255,0.8)",
                fontSize: "1rem",
                color: "#6b21a8",
                boxSizing: "border-box",
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
            />
          </div>

          <button
            type="button"
            data-ocid="password.submit_button"
            className="unlock-btn"
            onClick={handleSubmit}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "14px",
              border: "none",
              background: "linear-gradient(135deg, #f9a8d4, #c4b5fd, #fed7aa)",
              color: "#6b21a8",
              fontSize: "1.05rem",
              fontWeight: 700,
              letterSpacing: "0.03em",
            }}
          >
            Unlock 💖
          </button>
        </div>

        {/* Wrong message */}
        {wrongMsg && (
          <p
            key={wrongIndex}
            style={{
              fontSize: "0.95rem",
              color: "#be185d",
              textAlign: "center",
              margin: 0,
              animation: "fadeIn 0.4s ease forwards",
              padding: "8px 16px",
              background: "rgba(249,168,212,0.2)",
              borderRadius: "10px",
            }}
          >
            {wrongMsg}
          </p>
        )}
      </div>
    </div>
  );
}
