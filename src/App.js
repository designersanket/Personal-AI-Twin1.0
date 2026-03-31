import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };

    // add user message
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: userMessage.text })
      });

      const data = await res.json();

      const botMessage = { role: "bot", text: data.reply };

      // add only bot message (FIXED BUG)
      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      setMessages(prev => [
        ...prev,
        { role: "bot", text: "Error connecting to server" }
      ]);
    }

    setLoading(false);
  };

  return (
    <div style={{
      padding: "20px",
      background: "#0f172a",
      height: "100vh",
      color: "white"
    }}>
      <h2 style={{ textAlign: "center" }}>Sanket's Digital Twin</h2>

      {/* Chat Box */}
      <div style={{
        height: "70vh",
        overflowY: "auto",
        border: "1px solid #334155",
        padding: "10px",
        borderRadius: "10px",
        background: "#020617"
      }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              margin: "10px 0"
            }}
          >
            <div
              style={{
                maxWidth: "60%",
                padding: "12px",
                borderRadius: "12px",
                background: msg.role === "user" ? "#2563eb" : "#1e293b",
                color: "white",
                lineHeight: "1.5",
                wordWrap: "break-word",
                whiteSpace: "pre-wrap"
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ color: "#94a3b8" }}>
            AI is typing...
          </div>
        )}
      </div>

      {/* Input */}
      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            outline: "none"
          }}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;