"use server";

import sharp from 'sharp';

export async function processImageAction(base64Image: string) {
  try {
    // 1. Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
    const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, "");
    const imageBuffer = Buffer.from(base64Data, 'base64');

    // 2. Compress using Sharp
    // We limit width to 2000px and set quality to 80% to ensure < 1MB
    const compressedBuffer = await sharp(imageBuffer)
      .jpeg({ quality: 70, mozjpeg: true })
      .toBuffer();

    // 3. Convert back to base64 for OCR.space
    const compressedBase64 = `data:image/jpeg;base64,${compressedBuffer.toString('base64')}`;

    // 4. Call OCR.space Engine 3
    const formData = new FormData();
    formData.append("base64Image", compressedBase64);
    formData.append("apikey", process.env.OCR_SPACE_API_KEY || "helloworld");
    formData.append("OCREngine", "3");

    const ocrResponse = await fetch("https://api.ocr.space/parse/image", {
      method: "POST",
      body: formData,
    });

    const ocrData = await ocrResponse.json();
    const extractedText = ocrData.ParsedResults?.[0]?.ParsedText || "";

    if (!extractedText) throw new Error("No text found in image.");

    // 5. Pipe to DeepSeek
    const deepSeekResponse = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: "Clean up and format this OCR text." +  `Return ONLY valid JSON in this exact format for example,
"
 {
    "score": [{"left": 0, "right": 3}],
    "stats": [
        {"name": "Possession", "left": "55", "right": "45"},
        {"name": "Shots", "left": "1", "right": "6"},
        {"name": "Shots on Target", "left": "0", "right": "4"},
        {"name": "Fouls", "left": "1", "right": "0"},
        {"name": "Offsides", "left": "0", "right": "0"},
        {"name": "Corner Kicks", "left": "1", "right": "0"},
        {"name": "Free Kicks", "left": "0", "right": "1"},
        {"name": "Passes", "left": "79", "right": "52"},
        {"name": "Successful Passes", "left": "54", "right": "38"},
        {"name": "Crosses", "left": "2", "right": "2"},
        {"name": "Interceptions", "left": "13", "right": "21"},
        {"name": "Tackles", "left": "7", "right": "8"},
        {"name": "Saves", "left": "1", "right": "0"}
    ]
} 
"
Rules:
- If there is uncomplete set it to 0
- Preserve labels exactly
- Preserve numbers exactly
- No explanation
- No markdown` },
          { role: "user", content: extractedText }
        ]
      })
    });

    const aiData = await deepSeekResponse.json();
    return { text: aiData.choices[0].message.content };

  } catch (error) {
    console.error("Server Error:", error);
    return { text: "Failed to process image on server." };
  }
}