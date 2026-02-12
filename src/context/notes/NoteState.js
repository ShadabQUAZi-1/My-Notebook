import NoteContext from "./NoteContext";
import { useState } from "react";
const NoteState = ({childern}) => {
    const s1 = {
        "name": "Shadab",
        "class": "A"
    }
    const [state, setState] = useState(s1);

    const update = () => {
setTimeout(() => {
    setState({
        "name": "Quazi",
        "class": "z"
    })
}, 2000);
    } 
    return (
        <NoteContext.Provider value={{state:state, update:update}}>
            {childern}
        </NoteContext.Provider>
    )
}

export default NoteState;