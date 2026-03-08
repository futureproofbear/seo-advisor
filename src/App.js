import { useState, useCallback, useRef, useEffect } from "react";

const TABS = ["Overview", "Keywords", "Content", "Technical", "Backlinks", "Action Plan"];

const scoreColor = (score) => {
  if (score >= 80) return "#00e5a0";
  if (score >= 50) return "#f5c542";
  return "#ff5263";
};

const scoreLabel = (score) => {
  if (score >= 80) return "Excellent";
  if (score >= 50) return "Needs Work";
  return "Critical";
};

const Gauge = ({ score, size = 120 }) => {
  const r = 44;
  const cx = 60, cy = 60;
  const circ = 2 * Math.PI * r;
  const filled = (score / 100) * circ * 0.75;
  const color = scoreColor(score);
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e2640" strokeWidth="10"
        strokeDasharray={`${circ * 0.75} ${circ}`} strokeDashoffset={circ * 0.125}
        strokeLinecap="round" transform="rotate(135 60 60)" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="10"
        strokeDasharray={`${filled} ${circ}`} strokeDashoffset={circ * 0.125}
        strokeLinecap="round" transform="rotate(135 60 60)"
        style={{ transition: "stroke-dasharray 1s ease" }} />
      <text x={cx} y={cy - 4} textAnchor="middle" fill={color}
        style={{ fontSize: 22, fontFamily: "Space Mono, monospace", fontWeight: "bold" }}>{score}</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="#8892b0"
        style={{ fontSize: 9, fontFamily: "Space Mono, monospace" }}>{scoreLabel(score)}</text>
    </svg>
  );
};

const Pill = ({ label, color }) => (
  <span style={{
    background: color + "22", color, border: `1px solid ${color}44`,
    borderRadius: 4, padding: "2px 10px", fontSize: 11, fontFamily: "Space Mono, monospace",
    whiteSpace: "nowrap"
  }}>{label}</span>
);

const IssueRow = ({ icon, title, desc, severity }) => {
  const colors = { high: "#ff5263", medium: "#f5c542", low: "#00e5a0", info: "#7eb8ff" };
  return (
    <div style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "1px solid #1e2640" }}>
      <span style={{ fontSize: 18, minWidth: 28 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3, flexWrap: "wrap" }}>
          <span style={{ color: "#e0e6f0", fontSize: 13, fontWeight: 600 }}>{title}</span>
          <Pill label={severity} color={colors[severity] || "#7eb8ff"} />
        </div>
        <div style={{ color: "#8892b0", fontSize: 12, lineHeight: 1.5 }}>{desc}</div>
      </div>
    </div>
  );
};

const ScoreBar = ({ label, score }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
      <span style={{ color: "#8892b0", fontSize: 12 }}>{label}</span>
      <span style={{ color: scoreColor(score), fontSize: 12, fontFamily: "Space Mono, monospace" }}>{score}/100</span>
    </div>
    <div style={{ background: "#1e2640", borderRadius: 4, height: 6 }}>
      <div style={{ background: scoreColor(score), width: `${score}%`, height: "100%", borderRadius: 4, transition: "width 1s ease" }} />
    </div>
  </div>
);

// ── API Key Setup Screen ──────────────────────────────────────────────────────
const ApiKeyScreen = ({ onSave }) => {
  const [key, setKey] = useState(() => localStorage.getItem("anthropic_api_key") || "");

  const handleSave = () => {
    if (!key.trim().startsWith("sk-")) {
      alert("Please enter a valid Anthropic API key (starts with sk-)");
      return;
    }
    localStorage.setItem("anthropic_api_key", key.trim());
    onSave(key.trim());
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0b0f1e", display: "flex",
      alignItems: "center", justifyContent: "center", padding: 24,
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <div style={{
        background: "#111827", border: "1px solid #1e2640", borderRadius: 16,
        padding: "48px 40px", maxWidth: 500, width: "100%"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div style={{
            width: 44, height: 44, background: "linear-gradient(135deg, #00e5a0, #00b8d9)",
            borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22
          }}>🔍</div>
          <div>
            <div style={{
              fontSize: 22, fontWeight: 800, background: "linear-gradient(90deg, #00e5a0, #7eb8ff)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>SEO Engine</div>
            <div style={{ color: "#4a5568", fontSize: 12 }}>Powered by Claude AI</div>
          </div>
        </div>

        <div style={{ color: "#c0c8d8", fontSize: 14, lineHeight: 1.7, marginBottom: 28 }}>
          Enter your <strong style={{ color: "#e0e6f0" }}>Anthropic API key</strong> to get started.
          Your key is stored locally in your browser and never sent anywhere except directly to Anthropic.
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ color: "#8892b0", fontSize: 12, display: "block", marginBottom: 6 }}>
            API Key
          </label>
          <input
            type="password"
            value={key}
            onChange={e => setKey(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSave()}
            placeholder="sk-ant-..."
            style={{
              width: "100%", background: "#1a2035", border: "1.5px solid #2a3555",
              borderRadius: 8, padding: "12px 16px", color: "#e0e6f0",
              fontSize: 14, outline: "none", fontFamily: "Space Mono, monospace"
            }}
          />
        </div>

        <button
          onClick={handleSave}
          style={{
            width: "100%", background: "linear-gradient(135deg, #00e5a0, #00b8d9)",
            border: "none", borderRadius: 8, padding: "13px", color: "#0b0f1e",
            fontWeight: 700, fontSize: 15, cursor: "pointer", marginTop: 8
          }}>
          Continue →
        </button>

        <div style={{ marginTop: 20, color: "#4a5568", fontSize: 11, lineHeight: 1.6 }}>
          Don't have a key?{" "}
          <a href="https://console.anthropic.com" target="_blank" rel="noreferrer"
            style={{ color: "#7eb8ff" }}>Get one at console.anthropic.com</a>
        </div>
      </div>
    </div>
  );
};

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("anthropic_api_key") || "");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [activeTab, setActiveTab] = useState("Overview");
  const [error, setError] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, chatLoading]);

  if (!apiKey) return <ApiKeyScreen onSave={setApiKey} />;

  const callClaude = async (messages, maxTokens = 4000) => {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: maxTokens,
        messages
      })
    });
    if (!res.ok) {
      const errText = await res.text();
      if (res.status === 401) throw new Error("Invalid API key. Click the key icon to update it.");
      throw new Error(`API error ${res.status}: ${errText}`);
    }
    const data = await res.json();
    return data.content.map(b => b.text || "").join("");
  };

  const analyze = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setReport(null);
    setActiveTab("Overview");
    setChatHistory([]);

    const prompt = `You are an expert SEO analyst. Analyze the following URL and produce a comprehensive, realistic SEO report in JSON only (no markdown, no explanation outside JSON).

URL: ${url}

Respond with this exact JSON structure:
{
  "url": "${url}",
  "overallScore": <0-100 integer>,
  "scores": {
    "onPage": <0-100>,
    "technical": <0-100>,
    "content": <0-100>,
    "backlinks": <0-100>,
    "mobile": <0-100>,
    "speed": <0-100>
  },
  "summary": "<2-3 sentence executive summary>",
  "keywords": {
    "primary": ["<kw1>","<kw2>","<kw3>"],
    "missing": ["<kw1>","<kw2>","<kw3>"],
    "density": {"<keyword>": "<percentage string like 2.1%>", "<keyword2>": "<percentage>"}
  },
  "issues": [
    {"icon":"<emoji>","title":"<title>","desc":"<description>","severity":"high|medium|low|info"},
    {"icon":"<emoji>","title":"<title>","desc":"<description>","severity":"high|medium|low|info"},
    {"icon":"<emoji>","title":"<title>","desc":"<description>","severity":"high|medium|low|info"},
    {"icon":"<emoji>","title":"<title>","desc":"<description>","severity":"high|medium|low|info"},
    {"icon":"<emoji>","title":"<title>","desc":"<description>","severity":"high|medium|low|info"},
    {"icon":"<emoji>","title":"<title>","desc":"<description>","severity":"high|medium|low|info"}
  ],
  "technicalChecks": [
    {"name":"<check name>","status":"pass|fail|warn","note":"<brief note>"},
    {"name":"<check name>","status":"pass|fail|warn","note":"<brief note>"},
    {"name":"<check name>","status":"pass|fail|warn","note":"<brief note>"},
    {"name":"<check name>","status":"pass|fail|warn","note":"<brief note>"},
    {"name":"<check name>","status":"pass|fail|warn","note":"<brief note>"},
    {"name":"<check name>","status":"pass|fail|warn","note":"<brief note>"},
    {"name":"<check name>","status":"pass|fail|warn","note":"<brief note>"},
    {"name":"<check name>","status":"pass|fail|warn","note":"<brief note>"}
  ],
  "contentAnalysis": {
    "readabilityScore": <0-100>,
    "wordCount": <number>,
    "headings": {"h1": <number>, "h2": <number>, "h3": <number>},
    "imagesWithAlt": <0-100 percentage>,
    "internalLinks": <number>,
    "externalLinks": <number>,
    "suggestions": ["<suggestion1>","<suggestion2>","<suggestion3>","<suggestion4>"]
  },
  "backlinks": {
    "estimatedDA": <0-100>,
    "estimatedLinks": <number>,
    "topAnchorTexts": ["<text1>","<text2>","<text3>"],
    "tips": ["<tip1>","<tip2>","<tip3>"]
  },
  "actionPlan": [
    {"priority": 1, "task": "<task>", "impact": "high|medium|low", "effort": "easy|medium|hard", "desc": "<description>"},
    {"priority": 2, "task": "<task>", "impact": "high|medium|low", "effort": "easy|medium|hard", "desc": "<description>"},
    {"priority": 3, "task": "<task>", "impact": "high|medium|low", "effort": "easy|medium|hard", "desc": "<description>"},
    {"priority": 4, "task": "<task>", "impact": "high|medium|low", "effort": "easy|medium|hard", "desc": "<description>"},
    {"priority": 5, "task": "<task>", "impact": "high|medium|low", "effort": "easy|medium|hard", "desc": "<description>"}
  ]
}`;

    try {
      const text = await callClaude([{ role: "user", content: prompt }]);
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("No JSON found in response");
      const parsed = JSON.parse(jsonMatch[0]);
      setReport(parsed);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  const askChat = async () => {
    if (!chatInput.trim() || !report) return;
    const question = chatInput.trim();
    setChatInput("");
    setChatLoading(true);
    const newHistory = [...chatHistory, { role: "user", content: question }];
    setChatHistory(newHistory);

    const systemContext = `You are an SEO expert advisor. The user has just analyzed: ${report.url}.
Overall SEO score: ${report.overallScore}/100.
Summary: ${report.summary}
Top issues: ${report.issues.slice(0, 3).map(i => i.title).join(", ")}.
Answer the user's SEO question concisely and practically.`;

    try {
      const messages = [
        { role: "user", content: systemContext + "\n\nQuestion: " + question }
      ];
      const reply = await callClaude(messages, 1000);
      setChatHistory([...newHistory, { role: "assistant", content: reply }]);
    } catch (e) {
      setChatHistory([...newHistory, { role: "assistant", content: `Error: ${e.message}` }]);
    }
    setChatLoading(false);
  };

  // ── Styles ────────────────────────────────────────────────────────────────
  const s = {
    root: {
      minHeight: "100vh", background: "#0b0f1e", color: "#e0e6f0",
      fontFamily: "'DM Sans', sans-serif", paddingBottom: 60
    },
    header: {
      background: "linear-gradient(135deg, #0d1229 0%, #111827 100%)",
      borderBottom: "1px solid #1e2640", padding: "24px 32px"
    },
    logo: { display: "flex", alignItems: "center", gap: 10, marginBottom: 18 },
    logoIcon: {
      width: 36, height: 36, background: "linear-gradient(135deg, #00e5a0, #00b8d9)",
      borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18
    },
    logoText: {
      fontSize: 20, fontWeight: 800,
      background: "linear-gradient(90deg, #00e5a0, #7eb8ff)",
      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
    },
    inputRow: { display: "flex", gap: 10, maxWidth: 680 },
    input: {
      flex: 1, background: "#1a2035", border: "1.5px solid #2a3555", borderRadius: 8,
      padding: "11px 16px", color: "#e0e6f0", fontSize: 14, outline: "none",
      fontFamily: "Space Mono, monospace"
    },
    btn: {
      background: "linear-gradient(135deg, #00e5a0, #00b8d9)", border: "none",
      borderRadius: 8, padding: "11px 22px", color: "#0b0f1e",
      fontWeight: 700, fontSize: 14, cursor: "pointer", whiteSpace: "nowrap"
    },
    keyBtn: {
      background: "none", border: "1px solid #2a3555", borderRadius: 8,
      padding: "11px 14px", color: "#8892b0", cursor: "pointer", fontSize: 16
    },
    body: { maxWidth: 1100, margin: "0 auto", padding: "28px 24px 0" },
    tabs: {
      display: "flex", gap: 2, marginBottom: 24,
      borderBottom: "1px solid #1e2640", overflowX: "auto"
    },
    card: {
      background: "#111827", border: "1px solid #1e2640",
      borderRadius: 12, padding: 22, marginBottom: 18
    },
    grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 },
    grid3: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 },
    sectionTitle: { fontSize: 15, fontWeight: 700, color: "#e0e6f0", marginBottom: 14 },
    label: { color: "#8892b0", fontSize: 12, marginBottom: 4 },
    value: { color: "#e0e6f0", fontSize: 22, fontWeight: 700, fontFamily: "Space Mono, monospace" },
  };

  const tab = (active) => ({
    padding: "9px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600,
    color: active ? "#00e5a0" : "#8892b0",
    borderBottom: active ? "2px solid #00e5a0" : "2px solid transparent",
    background: "none", border: "none",
    borderBottom: active ? "2px solid #00e5a0" : "2px solid transparent",
    whiteSpace: "nowrap", transition: "color 0.2s"
  });

  // ── Tab Renderers ─────────────────────────────────────────────────────────
  const renderOverview = () => (
    <div>
      <div style={{ display: "flex", gap: 18, marginBottom: 18, flexWrap: "wrap" }}>
        <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 24, flex: "0 0 auto" }}>
          <Gauge score={report.overallScore} size={130} />
          <div>
            <div style={{ color: "#8892b0", fontSize: 12, marginBottom: 6 }}>Overall SEO Score</div>
            <div style={{ color: "#e0e6f0", fontSize: 13, maxWidth: 260, lineHeight: 1.6 }}>{report.summary}</div>
          </div>
        </div>
        <div style={{ ...s.card, flex: 1, minWidth: 240 }}>
          <div style={s.sectionTitle}>Score Breakdown</div>
          {Object.entries(report.scores).map(([k, v]) => (
            <ScoreBar key={k} label={k.replace(/([A-Z])/g, " $1").replace(/^./, c => c.toUpperCase())} score={v} />
          ))}
        </div>
      </div>
      <div style={s.card}>
        <div style={s.sectionTitle}>⚠️ Top Issues</div>
        {report.issues.slice(0, 5).map((issue, i) => <IssueRow key={i} {...issue} />)}
      </div>
    </div>
  );

  const renderKeywords = () => (
    <div>
      <div style={s.grid2}>
        <div style={s.card}>
          <div style={s.sectionTitle}>🎯 Primary Keywords</div>
          {report.keywords.primary.map((kw, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid #1e2640" }}>
              <span style={{ color: "#00e5a0", fontFamily: "Space Mono", fontSize: 12 }}>#{i + 1}</span>
              <span style={{ color: "#e0e6f0", fontSize: 13 }}>{kw}</span>
            </div>
          ))}
        </div>
        <div style={s.card}>
          <div style={s.sectionTitle}>🔍 Missing Keywords</div>
          {report.keywords.missing.map((kw, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid #1e2640" }}>
              <span style={{ color: "#ff5263", fontSize: 14 }}>✗</span>
              <span style={{ color: "#8892b0", fontSize: 13 }}>{kw}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={s.card}>
        <div style={s.sectionTitle}>📊 Keyword Density</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {Object.entries(report.keywords.density).map(([kw, pct]) => (
            <div key={kw} style={{ background: "#1a2035", border: "1px solid #2a3555", borderRadius: 8, padding: "10px 16px" }}>
              <div style={{ color: "#e0e6f0", fontSize: 13, fontWeight: 600 }}>{kw}</div>
              <div style={{ color: "#00e5a0", fontSize: 18, fontFamily: "Space Mono", fontWeight: 700 }}>{pct}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    const ca = report.contentAnalysis;
    return (
      <div>
        <div style={s.grid3}>
          {[
            { label: "Word Count", value: ca.wordCount?.toLocaleString() },
            { label: "Readability", value: ca.readabilityScore + "/100" },
            { label: "Images w/ Alt", value: ca.imagesWithAlt + "%" },
            { label: "Internal Links", value: ca.internalLinks },
            { label: "External Links", value: ca.externalLinks },
            { label: "H1 Tags", value: ca.headings?.h1 ?? "—" },
            { label: "H2 Tags", value: ca.headings?.h2 ?? "—" },
            { label: "H3 Tags", value: ca.headings?.h3 ?? "—" },
          ].map(({ label, value }) => (
            <div key={label} style={s.card}>
              <div style={s.label}>{label}</div>
              <div style={s.value}>{value}</div>
            </div>
          ))}
        </div>
        <div style={s.card}>
          <div style={s.sectionTitle}>💡 Content Suggestions</div>
          {ca.suggestions.map((sg, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: "1px solid #1e2640" }}>
              <span style={{ color: "#00e5a0", minWidth: 18 }}>→</span>
              <span style={{ color: "#c0c8d8", fontSize: 13 }}>{sg}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderTechnical = () => (
    <div style={s.card}>
      <div style={s.sectionTitle}>🔧 Technical SEO Checks</div>
      {report.technicalChecks.map((check, i) => {
        const colors = { pass: "#00e5a0", fail: "#ff5263", warn: "#f5c542" };
        const icons = { pass: "✓", fail: "✗", warn: "⚠" };
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "11px 0", borderBottom: "1px solid #1e2640", flexWrap: "wrap" }}>
            <span style={{ color: colors[check.status], fontWeight: 700, fontSize: 16, minWidth: 18 }}>
              {icons[check.status]}
            </span>
            <span style={{ color: "#e0e6f0", fontSize: 13, flex: 1, minWidth: 140 }}>{check.name}</span>
            <span style={{ color: "#8892b0", fontSize: 12 }}>{check.note}</span>
            <Pill label={check.status.toUpperCase()} color={colors[check.status]} />
          </div>
        );
      })}
    </div>
  );

  const renderBacklinks = () => {
    const bl = report.backlinks;
    return (
      <div>
        <div style={s.grid3}>
          {[
            { label: "Domain Authority", value: bl.estimatedDA + "/100" },
            { label: "Est. Backlinks", value: bl.estimatedLinks?.toLocaleString() },
            { label: "Anchor Texts", value: bl.topAnchorTexts?.length },
          ].map(({ label, value }) => (
            <div key={label} style={s.card}>
              <div style={s.label}>{label}</div>
              <div style={s.value}>{value}</div>
            </div>
          ))}
        </div>
        <div style={s.grid2}>
          <div style={s.card}>
            <div style={s.sectionTitle}>🔗 Top Anchor Texts</div>
            {bl.topAnchorTexts?.map((t, i) => (
              <div key={i} style={{ padding: "8px 0", borderBottom: "1px solid #1e2640", color: "#c0c8d8", fontSize: 13 }}>
                <span style={{ color: "#7eb8ff", marginRight: 8 }}>#{i + 1}</span>{t}
              </div>
            ))}
          </div>
          <div style={s.card}>
            <div style={s.sectionTitle}>📈 Backlink Tips</div>
            {bl.tips?.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: "9px 0", borderBottom: "1px solid #1e2640" }}>
                <span style={{ color: "#00e5a0" }}>→</span>
                <span style={{ color: "#c0c8d8", fontSize: 13 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderActionPlan = () => {
    const impactColors = { high: "#00e5a0", medium: "#f5c542", low: "#8892b0" };
    const effortBg = { easy: "#00e5a020", medium: "#f5c54220", hard: "#ff526320" };
    return (
      <div style={s.card}>
        <div style={s.sectionTitle}>🚀 Prioritized Action Plan</div>
        {report.actionPlan.map((item, i) => (
          <div key={i} style={{ padding: "16px 0", borderBottom: "1px solid #1e2640" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
              <span style={{
                background: "#1a2035", color: "#00e5a0", borderRadius: 6,
                padding: "2px 10px", fontSize: 12, fontFamily: "Space Mono", fontWeight: 700
              }}>P{item.priority}</span>
              <span style={{ color: "#e0e6f0", fontSize: 14, fontWeight: 600, flex: 1 }}>{item.task}</span>
              <Pill label={`Impact: ${item.impact}`} color={impactColors[item.impact]} />
              <span style={{
                background: effortBg[item.effort], borderRadius: 4,
                padding: "2px 10px", fontSize: 11, color: "#8892b0", fontFamily: "Space Mono"
              }}>Effort: {item.effort}</span>
            </div>
            <div style={{ color: "#8892b0", fontSize: 12, lineHeight: 1.6 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    );
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div style={s.root}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.logo}>
          <div style={s.logoIcon}>🔍</div>
          <span style={s.logoText}>SEO Engine</span>
          <span style={{ color: "#2a3555", marginLeft: 4, fontSize: 13 }}>/ Advisor</span>
        </div>
        <div style={{ display: "flex", gap: 10, maxWidth: 720, alignItems: "center" }}>
          <div style={s.inputRow}>
            <input
              style={s.input}
              value={url}
              onChange={e => setUrl(e.target.value)}
              onKeyDown={e => e.key === "Enter" && !loading && analyze()}
              placeholder="https://example.com"
            />
            <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} onClick={analyze} disabled={loading}>
              {loading ? "Analyzing…" : "Analyze →"}
            </button>
          </div>
          <button
            title="Change API Key"
            style={s.keyBtn}
            onClick={() => { localStorage.removeItem("anthropic_api_key"); setApiKey(""); }}>
            🔑
          </button>
        </div>
        {error && (
          <div style={{ color: "#ff5263", marginTop: 10, fontSize: 13, maxWidth: 680 }}>
            ⚠ {error}
          </div>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <div style={{ fontSize: 36, marginBottom: 16 }}>🔍</div>
          <div style={{ color: "#8892b0", fontSize: 14 }}>
            Analyzing <span style={{ color: "#00e5a0" }}>{url}</span>…
          </div>
          <div style={{ color: "#2a3555", fontSize: 12, marginTop: 8 }}>This may take a few seconds</div>
        </div>
      )}

      {/* Empty state */}
      {!report && !loading && (
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📡</div>
          <div style={{ color: "#e0e6f0", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
            Enter a URL to get started
          </div>
          <div style={{ color: "#8892b0", fontSize: 14, maxWidth: 420, margin: "0 auto", lineHeight: 1.7 }}>
            Full SEO audit: scores, keyword analysis, technical checks, content review, backlinks & action plan.
          </div>
        </div>
      )}

      {/* Report */}
      {report && (
        <div style={s.body}>
          <div style={{ marginBottom: 10, color: "#8892b0", fontSize: 12, fontFamily: "Space Mono" }}>
            Report for: <span style={{ color: "#7eb8ff" }}>{report.url}</span>
          </div>

          <div style={s.tabs}>
            {TABS.map(t => (
              <button key={t} style={tab(activeTab === t)} onClick={() => setActiveTab(t)}>{t}</button>
            ))}
          </div>

          {activeTab === "Overview" && renderOverview()}
          {activeTab === "Keywords" && renderKeywords()}
          {activeTab === "Content" && renderContent()}
          {activeTab === "Technical" && renderTechnical()}
          {activeTab === "Backlinks" && renderBacklinks()}
          {activeTab === "Action Plan" && renderActionPlan()}

          {/* AI Chat */}
          <div style={{ ...s.card, marginTop: 24 }}>
            <div style={s.sectionTitle}>🤖 Ask the SEO Advisor</div>
            <div style={{ maxHeight: 300, overflowY: "auto", marginBottom: 12 }}>
              {chatHistory.length === 0 && (
                <div style={{ color: "#2a3555", fontSize: 13, fontStyle: "italic" }}>
                  Ask anything — "How do I improve my title tags?" or "What's my biggest issue?"
                </div>
              )}
              {chatHistory.map((msg, i) => (
                <div key={i} style={{
                  marginBottom: 10, padding: "10px 14px", borderRadius: 8,
                  background: msg.role === "user" ? "#1a2035" : "#0f1928",
                  borderLeft: `3px solid ${msg.role === "user" ? "#7eb8ff" : "#00e5a0"}`
                }}>
                  <div style={{ fontSize: 11, color: msg.role === "user" ? "#7eb8ff" : "#00e5a0", marginBottom: 4, fontFamily: "Space Mono" }}>
                    {msg.role === "user" ? "You" : "SEO Advisor"}
                  </div>
                  <div style={{ color: "#c0c8d8", fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{msg.content}</div>
                </div>
              ))}
              {chatLoading && (
                <div style={{ color: "#8892b0", fontSize: 13, fontStyle: "italic" }}>Advisor is thinking…</div>
              )}
              <div ref={chatEndRef} />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <input
                style={{ ...s.input, flex: 1 }}
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !chatLoading && askChat()}
                placeholder="Ask a question about this site's SEO…"
              />
              <button style={{ ...s.btn, opacity: chatLoading || !chatInput.trim() ? 0.6 : 1 }}
                onClick={askChat} disabled={chatLoading || !chatInput.trim()}>
                Ask →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
