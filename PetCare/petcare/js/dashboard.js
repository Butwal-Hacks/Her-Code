async function askAI() {
  const question = document.getElementById("question").value;
  const pet = JSON.parse(localStorage.getItem("pet")) || {};
  if (!question) { alert("Ask something!"); return; }

  let prompt = `
You are a friendly pet care assistant.
Pet details:
Type: ${pet.type || "Unknown"}
Age: ${pet.age || "Unknown"}
Weight: ${pet.weight || "Unknown"}

Question: ${question}

Give short, safe advice. Warn if emergency.
`;

  document.getElementById("answer").innerText = "Thinking... 🤖";

  try {
    const res = await fetch("http://localhost:3000/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });

    const data = await res.json();
    document.getElementById("answer").innerText = data.answer;

  } catch(err) {
    document.getElementById("answer").innerText = "Error connecting to AI.";
    console.error(err);
  }
}
