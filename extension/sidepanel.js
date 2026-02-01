document.getElementById("analyzeBtn").onclick = async () => {
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "<i>Analyzing content... please wait.</i>";

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    chrome.tabs.sendMessage(tab.id, { action: "EXTRACT_CONTENT" }, async (res) => {
      if (!res || !res.content) {
        resultDiv.innerText = "No content found on this page.";
        return;
      }

      try {
        const response = await fetch("http://localhost:3001/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: res.content,
            url: tab.url
          })
        });

        if (!response.ok) throw new Error("Backend server error");

        const data = await response.json();

        resultDiv.innerHTML = `
          <div style="margin-bottom: 10px;">
            <strong>Verdict:</strong> <span style="color: ${data.verdict === 'Verified' ? 'green' : 'orange'}">${data.verdict}</span>
          </div>
          <div style="margin-bottom: 10px;">
            <strong>Confidence:</strong> ${data.confidence}%
          </div>
          <div>
            <strong>Summary:</strong><br>
            <p style="font-size: 0.9em; line-height: 1.4;">${data.summary}</p>
          </div>
        `;
      } catch (err) {
        resultDiv.innerText = "Error connecting to analysis server. Make sure your website backend is running on port 3001.";
        console.error(err);
      }
    });
  } catch (err) {
    resultDiv.innerText = "Error: " + err.message;
  }
};
