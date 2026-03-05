export const analyzeCommit = async (patch: string) => {
  const res = await fetch("/api/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ code: patch }),
  });

  return res.json();
};