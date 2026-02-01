app.post("/analyze", async (req, res) => {
  const { text } = req.body;

  // Call Gemini here
  res.json({
    summary: "This video discusses...",
    verdict: "Possibly Misleading",
    confidence: 72
  });
});
