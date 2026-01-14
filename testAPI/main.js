import OpenAI from "openai";

const openai = new OpenAI();

const response = await openai.responses.create({
    model: "deepseek-chat",
    input: [{
        role: "user",
        content: [
            { type: "input_text", text: "what's in this image?" },
            {
                type: "input_image",
                image_url: "https://preview.redd.it/do-stats-actually-matter-in-this-game-v0-8lzmbtzrcarf1.jpg?width=640&crop=smart&auto=webp&s=b895bb3c964f8226f6d96152a06b9abd04fd00c0",
            },
        ],
    }],
});

console.log(response.output_text);