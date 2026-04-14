export function ResponseBox({response,loading})
{
        if (!loading) return null;
        return(
        <p>{response}</p>
        )
    
}