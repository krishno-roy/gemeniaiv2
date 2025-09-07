export const URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

export const API_KEY = "AIzaSyC1NYyamkmxZuCSfJsPRhCCZpbZ47k8T20"; 

export async function callGemini(prompt) {
  try {
    const res = await fetch(`${URL}?key=${API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
}
