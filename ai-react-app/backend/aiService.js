import  OpenAI  from "openai";

export async function fetchAIResponse (prompt)  {
  const client = new OpenAI({
    apiKey: process.env.AI_API_KEY,
  });
   try{
   const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
     });
   return response.output_text;}
  catch (err){
    console.error("Error in fetchAIResponse:", err);
    throw err;
  }
}