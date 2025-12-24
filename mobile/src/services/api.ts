const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function generateImage(prompt: string) {
  const res = await fetch(`${API_URL}/generate-image`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt: prompt,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.log("API ERROR:", err);
    throw new Error(err);
  }

  return res.json();
}
