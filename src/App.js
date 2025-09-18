 import React from "react";

function App() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Hello world</h1>
      <p>I tried to code late at night, but my brain decided to go on vacation without telling me. The result? I spent 20 minutes debugging, only to realize I forgot a semicolon. At this point, I think my computer and I are in a toxic relationship — it only works when I give it coffee.</p>

<hr style={{ margin: "20px 0" }} />

<img src="/logo192.png" alt="React Logo" width="100" />
<div>
  <h2>images</h2>
  <img src="https://picsum.photos/id/1015/250/150" alt="nature 1" />
  <img src="https://picsum.photos/id/1016/250/150" alt="nature 2" />
  <img src="https://picsum.photos/id/1018/250/150" alt="nature 3" />
  <img src="https://picsum.photos/id/1019/250/150" alt="nature 3" />
</div>
<h2>listed items</h2>
<ul style={{ listStyle: "none", padding: 0 }}>
  <li>cars</li>
  <li>bags</li>
  <li>glasses</li>
  <li>beach</li>
  <li>horse</li>
</ul>
<div style={{ marginTop: "20px" }}>
        <button
          onClick={() => alert("hello! its me fiza")}
          style={{
            padding: "10px 20px",
            background: "#4cafef",
            border: "none",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer",
          }}
        >
          Click Me
        </button>
      </div>

    </div>
  );
}

export default App;
