import { useState } from "react";

const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
};

// Only alphanumeric, space, comma, newline
const ALLOWED_CHARS = /^[a-zA-Z0-9 ,\n]$/;
const sanitiseInput = (text) => (text || "").replace(/[^a-zA-Z0-9 ,\n]/g, "");

const isAllowedKey = (key) => {
    if (["Backspace", "Delete", "Tab", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(key)) return true;
    if (key.length === 1 && ALLOWED_CHARS.test(key)) return true;
    return false;
};

const parseList = (text) =>
    (text || "")
        .split(/[\n,]+/)
        .map((s) => s.trim())
        .filter(Boolean);

const group = (arr, size) => {
    const shuffled = shuffle(arr);
    const groups = [];
    for (let i = 0; i < shuffled.length; i += size) {
        const chunk = shuffled.slice(i, i + size);
        while (chunk.length < size) chunk.push(null);
        groups.push(chunk);
    }
    return groups;
};

const GROUP_SIZE_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 10];

// Theme from reference: dark navy, white, light gray, gold CTA, blue/teal accents
const THEME = {
    bg: "#0A0A10",
    bgNavy: "#0A1121",
    bgDark: "#0A0A1D",
    white: "#ffffff",
    gray: "#94a3b8",
    grayLight: "#cbd5e1",
    gold: "#FDBB2D",
    goldDim: "rgba(253, 187, 45, 0.2)",
    blue: "#3b82f6",
    blueDim: "rgba(59, 130, 246, 0.15)",
    teal: "#22d3ee",
    tealDim: "rgba(34, 211, 238, 0.15)",
};

// Floating math / random symbols for background (pi, probability, sum, product, infinity, sigma)
const FLOAT_SYMBOLS = [
    { char: "π", left: "8%", top: "15%" },
    { char: "∑", left: "88%", top: "25%" },
    { char: "∏", left: "12%", top: "70%" },
    { char: "∞", left: "85%", top: "60%" },
    { char: "σ", left: "75%", top: "12%" },
    { char: "P", left: "5%", top: "45%" },
    { char: "⟲", left: "92%", top: "80%" },
    { char: "∫", left: "18%", top: "88%" },
    { char: "μ", left: "82%", top: "40%" },
    { char: "π", left: "50%", top: "8%" },
    { char: "∑", left: "45%", top: "92%" },
];

export default function RandomiseGroup() {
    const [inputText, setInputText] = useState("");
    const [groupSize, setGroupSize] = useState(2);
    const [groups, setGroups] = useState([]);
    const [animating, setAnimating] = useState(false);
    const [error, setError] = useState("");

    const items = parseList(inputText);

    const handleBulkChange = (raw) => {
        setInputText(sanitiseInput(raw));
        setError("");
    };

    const handleKeyDown = (e) => {
        if (!isAllowedKey(e.key)) e.preventDefault();
    };

    const handleRandomise = () => {
        if (items.length === 0) {
            setError("Add or paste at least one item to get started.");
            return;
        }
        if (items.length < groupSize) {
            setError(
                `You need at least ${groupSize} item${groupSize > 1 ? "s" : ""} to form groups of ${groupSize}. You have ${items.length}.`
            );
            return;
        }
        setError("");
        setAnimating(true);
        setGroups([]);
        setTimeout(() => {
            setGroups(group([...items], groupSize));
            setAnimating(false);
        }, 500);
    };

    const handleClear = () => {
        setInputText("");
        setError("");
        setGroups([]);
    };

    const colors = [
        [THEME.gold, THEME.blue],
        [THEME.blue, THEME.teal],
        [THEME.teal, THEME.gold],
        [THEME.gold, THEME.teal],
        [THEME.blue, THEME.gold],
        [THEME.teal, THEME.blue],
        [THEME.gold, THEME.blue],
    ];

    return (
        <div className="app-root" style={{
            minHeight: "100vh",
            position: "relative",
            fontFamily: "'Courier New', monospace",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "clamp(16px, 4vw, 40px) clamp(16px, 4vw, 24px)",
            paddingTop: "max(calc(env(safe-area-inset-top) + 20px), 36px)",
            paddingBottom: "env(safe-area-inset-bottom)",
            boxSizing: "border-box",
        }}>
            {/* Animated background: Web3 space → glow → clouds → smoke */}
            <div className="bg-space" />
            <div className="bg-stars" />
            <div className="bg-water" />
            <div className="bg-cloud bg-cloud-1" />
            <div className="bg-cloud bg-cloud-2" />
            <div className="bg-cloud bg-cloud-3" />
            <div className="bg-smoke bg-smoke-1" />
            <div className="bg-smoke bg-smoke-2" />
            {/* Floating math / random symbols with 3D-style motion */}
            <div className="float-symbols-wrapper">
                {FLOAT_SYMBOLS.map((s, i) => (
                    <div
                        key={i}
                        className="float-symbol"
                        style={{
                            left: s.left,
                            top: s.top,
                            animationDelay: `${i * 0.8}s`,
                            color: i % 3 === 0 ? THEME.goldDim : i % 3 === 1 ? THEME.blueDim : THEME.tealDim,
                        }}
                    >
                        {s.char}
                    </div>
                ))}
            </div>
            <div className="bg-vignette" />

            <div style={{
                position: "relative",
                zIndex: 1,
                width: "100%",
                maxWidth: "520px",
                flex: "1 0 auto",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}>
            <div style={{
                textAlign: "center",
                marginBottom: "clamp(24px, 5vw, 40px)",
                marginTop: "8px",
                animation: "fadeDown 0.8s ease-out",
            }}>
                <h1 style={{
                    fontSize: "clamp(28px, 6vw, 56px)",
                    fontWeight: "900",
                    margin: 0,
                    color: THEME.white,
                    lineHeight: 1.1,
                    letterSpacing: "-2px",
                    textShadow: `0 0 40px ${THEME.goldDim}`,
                }}>
                    RANDOMISE & GROUP
                </h1>
                <p style={{
                    color: THEME.gray,
                    marginTop: "clamp(8px, 2vw, 12px)",
                    fontSize: "clamp(12px, 2.5vw, 14px)",
                    letterSpacing: "1px",
                }}>
                    Add, paste, or edit · Pick group size · Randomise
                </p>
            </div>

            <div className="glass-card" style={{
                width: "100%",
                maxWidth: "520px",
                background: "rgba(10, 10, 16, 0.7)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: `1px solid ${error ? "rgba(239, 68, 68, 0.4)" : "rgba(59, 130, 246, 0.2)"}`,
                borderRadius: "clamp(12px, 3vw, 20px)",
                padding: "clamp(20px, 4vw, 24px)",
                marginBottom: "clamp(16px, 4vw, 24px)",
                transition: "border-color 0.2s ease, box-shadow 0.3s ease",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
                animation: "cardIn 0.6s ease-out",
            }}>
                <label style={{
                    color: THEME.grayLight,
                    fontSize: "clamp(10px, 2vw, 12px)",
                    letterSpacing: "3px",
                    display: "block",
                    marginBottom: "10px",
                }}>
                    PASTE LIST (one per line or comma-separated)
                </label>
                <textarea
                    value={inputText}
                    onChange={(e) => handleBulkChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onPaste={(e) => {
                        e.preventDefault();
                        const el = e.target;
                        const pasted = (e.clipboardData || window.clipboardData).getData("text");
                        const sanitised = sanitiseInput(pasted);
                        const start = el.selectionStart;
                        const end = el.selectionEnd;
                        const newText = sanitiseInput(inputText.slice(0, start) + sanitised + inputText.slice(end));
                        setInputText(newText);
                        setError("");
                        setTimeout(() => {
                            const pos = start + sanitised.length;
                            el.selectionStart = el.selectionEnd = Math.min(pos, newText.length);
                        }, 0);
                    }}
                    placeholder={"Room 101\nRoom 102\nRoom 103\nRoom 104"}
                    rows={5}
                    style={{
                        width: "100%",
                        minHeight: "100px",
                        background: "rgba(10, 10, 21, 0.6)",
                        border: "1px solid rgba(59, 130, 246, 0.2)",
                        borderRadius: "clamp(8px, 2vw, 12px)",
                        color: THEME.grayLight,
                        fontSize: "clamp(14px, 3vw, 16px)",
                        padding: "clamp(12px, 3vw, 16px)",
                        fontFamily: "'Courier New', monospace",
                        resize: "vertical",
                        outline: "none",
                        boxSizing: "border-box",
                        lineHeight: "1.6",
                    }}
                />

                {items.length > 0 && (
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginTop: "10px",
                        flexWrap: "wrap",
                    }}>
                        <p style={{
                            color: THEME.gray,
                            fontSize: "clamp(11px, 2vw, 12px)",
                            margin: 0,
                            letterSpacing: "1px",
                        }}>
                            {items.length} item{items.length !== 1 ? "s" : ""} in list
                        </p>
                        <button
                            type="button"
                            onClick={handleClear}
                            style={{
                                minHeight: "44px",
                                padding: "8px 14px",
                            background: "rgba(59, 130, 246, 0.15)",
                            border: "1px solid rgba(59, 130, 246, 0.3)",
                            borderRadius: "8px",
                            color: THEME.teal,
                                fontSize: "12px",
                                cursor: "pointer",
                            }}
                        >
                            Clear list
                        </button>
                    </div>
                )}

                <label style={{
                    color: THEME.grayLight,
                    fontSize: "clamp(10px, 2vw, 12px)",
                    letterSpacing: "3px",
                    display: "block",
                    marginTop: "clamp(16px, 4vw, 20px)",
                    marginBottom: "8px",
                }}>
                    GROUP SIZE
                </label>
                <select
                    value={groupSize}
                    onChange={(e) => { setGroupSize(Number(e.target.value)); setError(""); }}
                    style={{
                        width: "100%",
                        minHeight: "44px",
                        padding: "10px 40px 10px 14px",
                        background: "rgba(10, 17, 33, 0.8)",
                        border: "1px solid rgba(59, 130, 246, 0.3)",
                        borderRadius: "clamp(8px, 2vw, 12px)",
                        color: THEME.grayLight,
                        fontSize: "clamp(14px, 3vw, 16px)",
                        fontFamily: "'Courier New', monospace",
                        cursor: "pointer",
                        marginBottom: "16px",
                        boxSizing: "border-box",
                        appearance: "none",
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 12px center",
                    }}
                >
                    {GROUP_SIZE_OPTIONS.map((n) => (
                        <option key={n} value={n}>
                            {n === 1 ? "1 (single)" : `${n} per group`}
                        </option>
                    ))}
                </select>

                {error && (
                    <div style={{
                        background: "rgba(239, 68, 68, 0.12)",
                        border: "1px solid rgba(239, 68, 68, 0.35)",
                        borderRadius: "clamp(8px, 2vw, 12px)",
                        padding: "12px 14px",
                        marginBottom: "16px",
                    }}>
                        <p style={{ color: "#fca5a5", fontSize: "clamp(12px, 2.5vw, 14px)", margin: 0 }}>{error}</p>
                    </div>
                )}
                <button
                    type="button"
                    onClick={handleRandomise}
                    disabled={animating || items.length === 0}
                    style={{
                        marginTop: "4px",
                        width: "100%",
                        minHeight: "48px",
                        padding: "clamp(14px, 3vw, 18px)",
                        background: animating || items.length === 0
                            ? "rgba(30, 41, 59, 0.5)"
                            : THEME.gold,
                        border: "none",
                        borderRadius: "clamp(8px, 2vw, 12px)",
                        color: animating || items.length === 0 ? THEME.gray : "#0A0A10",
                        fontWeight: "900",
                        fontSize: "clamp(13px, 2.5vw, 15px)",
                        letterSpacing: "2px",
                        cursor: animating || items.length === 0 ? "not-allowed" : "pointer",
                        transition: "all 0.3s ease",
                        textTransform: "uppercase",
                    }}
                >
                    {animating ? "🎲 Shuffling..." : "🎲 Randomise & Group"}
                </button>
            </div>

            {groups.length > 0 && (
                <div style={{
                    width: "100%",
                    maxWidth: "520px",
                    position: "relative",
                    zIndex: 1,
                    animation: "fadeUp 0.5s ease-out",
                }}>
                    <div style={{
                        color: THEME.gray,
                        fontSize: "clamp(10px, 2vw, 12px)",
                        letterSpacing: "4px",
                        textAlign: "center",
                        marginBottom: "clamp(16px, 4vw, 20px)",
                    }}>
                        {groups.length} GROUP{groups.length !== 1 ? "S" : ""} GENERATED
                    </div>

                    {groups.map((grp, i) => {
                        const [c1, c2] = colors[i % colors.length];
                        return (
                            <div
                                key={i}
                                className="glass-card"
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "clamp(10px, 2vw, 14px)",
                                    marginBottom: "clamp(10px, 2vw, 14px)",
                                    animation: "fadeUp 0.4s ease forwards",
                                    animationDelay: `${i * 80}ms`,
                                    opacity: 0,
                                    background: "rgba(10, 10, 16, 0.5)",
                                    backdropFilter: "blur(12px)",
                                    WebkitBackdropFilter: "blur(12px)",
                                    border: "1px solid rgba(59, 130, 246, 0.15)",
                                    borderRadius: "clamp(10px, 2vw, 14px)",
                                    padding: "clamp(12px, 3vw, 16px) clamp(14px, 3vw, 20px)",
                                    boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
                                }}
                            >
                                <div style={{
                                    width: "clamp(26px, 6vw, 32px)",
                                    height: "clamp(26px, 6vw, 32px)",
                                    borderRadius: "50%",
                                    background: `linear-gradient(135deg, ${c1}, ${c2})`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "clamp(11px, 2.5vw, 13px)",
                                    fontWeight: "900",
                                    color: THEME.bg,
                                    flexShrink: 0,
                                }}>
                                    {i + 1}
                                </div>
                                <span style={{
                                    color: c1,
                                    fontWeight: "700",
                                    fontSize: "clamp(13px, 2.5vw, 15px)",
                                    letterSpacing: "0.5px",
                                    fontFamily: "'Courier New', monospace",
                                    wordBreak: "break-word",
                                    flex: 1,
                                }}>
                                    [{grp.map((m) => m ?? "—").join(", ")}]
                                </span>
                            </div>
                        );
                    })}

                    <button
                        type="button"
                        onClick={handleRandomise}
                        style={{
                            marginTop: "clamp(8px, 2vw, 12px)",
                            width: "100%",
                            minHeight: "44px",
                            padding: "12px 16px",
                            background: "rgba(59, 130, 246, 0.12)",
                            border: "1px solid rgba(34, 211, 238, 0.3)",
                            borderRadius: "clamp(8px, 2vw, 12px)",
                            color: THEME.teal,
                            fontSize: "clamp(12px, 2.5vw, 13px)",
                            letterSpacing: "2px",
                            cursor: "pointer",
                            textTransform: "uppercase",
                            transition: "all 0.2s ease",
                        }}
                        onMouseOver={(e) => {
                            e.target.style.borderColor = "rgba(34, 211, 238, 0.5)";
                            e.target.style.background = "rgba(59, 130, 246, 0.2)";
                        }}
                        onMouseOut={(e) => {
                            e.target.style.borderColor = "rgba(34, 211, 238, 0.3)";
                            e.target.style.background = "rgba(59, 130, 246, 0.12)";
                        }}
                    >
                        🔀 Reshuffle
                    </button>
                </div>
            )}

            </div>

            <style>{`
        .app-root { overflow-x: hidden; }
        .glass-card:focus-within { box-shadow: 0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(59, 130, 246, 0.25); }

        /* Floating math symbols – 3D-style drift */
        .float-symbols-wrapper {
          position: fixed;
          inset: 0;
          z-index: 0;
          perspective: 800px;
          pointer-events: none;
          overflow: hidden;
        }
        .float-symbol {
          position: absolute;
          font-size: clamp(24px, 5vw, 42px);
          font-weight: 700;
          font-family: system-ui, "Segoe UI", sans-serif;
          opacity: 0.35;
          animation: symbolFloat 12s ease-in-out infinite;
          transform-style: preserve-3d;
        }
        @keyframes symbolFloat {
          0%, 100% { transform: translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg); opacity: 0.3; }
          25% { transform: translate3d(8px, -12px, 20px) rotateY(8deg) rotateX(-5deg); opacity: 0.45; }
          50% { transform: translate3d(-6px, 8px, -10px) rotateY(-10deg) rotateX(6deg); opacity: 0.35; }
          75% { transform: translate3d(10px, 6px, 15px) rotateY(5deg) rotateX(8deg); opacity: 0.4; }
        }
        button, select { -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
        select { -webkit-appearance: none; -moz-appearance: none; appearance: none; }
        textarea { -webkit-tap-highlight-color: transparent; }

        /* Space: dark navy (reference theme) */
        .bg-space {
          position: fixed;
          inset: 0;
          background: linear-gradient(180deg, #0A0A10 0%, #0A1121 30%, #0A0A1D 60%, #0A0A10 100%);
          z-index: 0;
        }

        /* Twinkling stars – white with subtle gold/blue tint */
        .bg-stars {
          position: fixed;
          inset: 0;
          z-index: 0;
          background-image:
            radial-gradient(2px 2px at 10% 20%, rgba(255,255,255,0.9), transparent),
            radial-gradient(2px 2px at 90% 70%, rgba(253, 187, 45, 0.5), transparent),
            radial-gradient(2px 2px at 50% 50%, rgba(255,255,255,0.7), transparent),
            radial-gradient(2px 2px at 25% 80%, rgba(34, 211, 238, 0.4), transparent),
            radial-gradient(2px 2px at 75% 15%, rgba(255,255,255,0.6), transparent),
            radial-gradient(2px 2px at 60% 40%, rgba(59, 130, 246, 0.4), transparent),
            radial-gradient(2px 2px at 30% 60%, rgba(255,255,255,0.5), transparent),
            radial-gradient(2px 2px at 85% 90%, rgba(253, 187, 45, 0.4), transparent);
          background-size: 200% 200%, 180% 180%, 220% 220%, 190% 190%, 210% 210%, 200% 200%, 185% 185%, 195% 195%;
          background-position: 0% 0%, 100% 100%, 50% 0%, 0% 100%, 100% 0%, 50% 100%, 0% 50%, 100% 50%;
          animation: starsTwinkle 4s ease-in-out infinite;
        }

        /* Deep layer: blue/teal wash */
        .bg-water {
          position: fixed;
          inset: 0;
          z-index: 0;
          background: linear-gradient(180deg,
            transparent 0%,
            rgba(59, 130, 246, 0.04) 30%,
            rgba(34, 211, 238, 0.05) 60%,
            rgba(59, 130, 246, 0.03) 100%);
          animation: waterWave 8s ease-in-out infinite;
        }
        .bg-water::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg,
            transparent 0%,
            rgba(34, 211, 238, 0.04) 25%,
            transparent 50%,
            rgba(253, 187, 45, 0.03) 75%,
            transparent 100%);
          background-size: 200% 100%;
          animation: waterShine 12s linear infinite;
        }

        /* Clouds: soft blue/teal */
        .bg-cloud {
          position: fixed;
          border-radius: 50%;
          filter: blur(40px);
          opacity: 0.4;
          z-index: 0;
        }
        .bg-cloud-1 {
          width: 80vw;
          height: 30vh;
          max-width: 600px;
          background: rgba(59, 130, 246, 0.12);
          top: 5%;
          left: -30%;
          box-shadow: 60px 0 80px rgba(59, 130, 246, 0.1);
          animation: cloudDrift 25s linear infinite;
        }
        .bg-cloud-2 {
          width: 70vw;
          height: 25vh;
          max-width: 500px;
          background: rgba(34, 211, 238, 0.1);
          top: 35%;
          left: 100%;
          box-shadow: -50px 0 70px rgba(59, 130, 246, 0.1);
          animation: cloudDrift 30s linear infinite reverse;
          animation-delay: -10s;
        }
        .bg-cloud-3 {
          width: 60vw;
          height: 22vh;
          max-width: 450px;
          background: rgba(253, 187, 45, 0.08);
          bottom: 15%;
          left: -20%;
          animation: cloudDrift 28s linear infinite;
          animation-delay: -5s;
        }

        /* Smoke: light blue/gray mist */
        .bg-smoke {
          position: fixed;
          inset: 0;
          z-index: 0;
          filter: blur(60px);
          pointer-events: none;
        }
        .bg-smoke-1 {
          background: radial-gradient(ellipse 80% 50% at 30% 60%, rgba(59, 130, 246, 0.08) 0%, transparent 60%);
          animation: smokeDrift 20s ease-in-out infinite;
        }
        .bg-smoke-2 {
          background: radial-gradient(ellipse 60% 80% at 70% 30%, rgba(34, 211, 238, 0.06) 0%, transparent 55%);
          animation: smokeDrift 25s ease-in-out infinite reverse;
          animation-delay: -8s;
        }

        .bg-vignette {
          position: fixed;
          inset: 0;
          background: radial-gradient(ellipse 85% 85% at 50% 50%, transparent 50%, rgba(10, 10, 16, 0.5) 100%);
          pointer-events: none;
          z-index: 0;
        }

        @keyframes starsTwinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        @keyframes waterWave {
          0%, 100% { opacity: 0.85; }
          50% { opacity: 1; }
        }

        @keyframes waterShine {
          0% { background-position: 0% 0; }
          100% { background-position: 200% 0; }
        }

        @keyframes cloudDrift {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(100vw + 100%)); }
        }

        @keyframes smokeDrift {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.8; }
          33% { transform: translate(3%, -2%) scale(1.02); opacity: 1; }
          66% { transform: translate(-2%, 3%) scale(0.98); opacity: 0.9; }
        }

        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes cardIn {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}
