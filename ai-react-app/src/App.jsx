import {Input} from './components/InputBox.jsx';
import { ResponseBox } from './components/ResponseBox.jsx';
import { ErrorMessage} from './components/ErrorMessage.jsx';
import { AskButton } from './components/Button.jsx';
import {useState} from "react";
import { useAIHook } from './Hooks/AIHook.jsx';
export function App(){
    const [text,setInput]= useState("");
    const {response, error, loading, askAI,clearError} = useAIHook();
    function handleInputChange(value){
        setInput(value);
        

        if(error)
        {
            clearError();
        }
    }
    function handleClick()
    {
        askAI (text);
        setInput("");
    }
    return (
        <div>
         <Input             //abhayraj
         value = {text}
         onChange={handleInputChange} />
            <AskButton 
            loading = {loading}
            onClick={handleClick}
            />
            <ResponseBox
            response={response}
            loading={loading}
            />
            <ErrorMessage
            error={error}
            />
        </div>
    )
}
export default App
