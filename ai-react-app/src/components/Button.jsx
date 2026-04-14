 export function AskButton({loading,onClick })
{
    return(
        <button
        onClick={onClick}
        disabled={loading}
        
        >{loading?"thinkng":"Ask"}</button>
    )

}