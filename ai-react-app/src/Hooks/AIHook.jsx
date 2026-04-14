import {useState} from 'react';
export function useAIHook() 
{
    const[loading,setLoading]= useState(false);
    const[response,setResponse]= useState("");
    const[error,setError]= useState (null);
    async function askAI(prompt)
    {   
        if (!prompt.trim()) 
            {
                setError ("Prompt cannot be empty");
                return;
            }
        setError (null);    
        setLoading (true);
         try {
            // Call YOUR BACKEND, not AI directly
            const result = await fetch("http://localhost:5000/api/ask-ai", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });
            
            if (!result.ok) throw new Error("Failed to fetch");
            const data = await result.json();
            setResponse(data.response);
            
        }
         catch (err)
         {
            setError ("An error occurred while fetching the AI response.");
         }
         finally
        {
            setLoading (false);
            
            
        }
        
    }
    return {loading, response, error, askAI,clearError: () => setError(null)};
}