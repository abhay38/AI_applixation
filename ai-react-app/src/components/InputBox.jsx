
export function Input({text, onChange})
{
    
    return (
        <input
        value = {text}
        onChange = {(e) =>onChange (e.target.value)}
        />
    );
}