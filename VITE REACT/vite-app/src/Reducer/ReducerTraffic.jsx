import { useReducer } from "react";

const initialState={
    act: ""
}
 function reducer(state,actions){
    switch(actions.type){
        case 'red':
            return {act: "STOP"}
        case 'yellow':
            return {act: "WAIT"}
        case 'green':
            return {act: "GO"} 
        default:
            return state 
    }
 }

function ReducerTraffic(){
    const [state,dispatch] = useReducer(reducer,initialState)
    return(
        <>
        {state.act}
        <button onClick={()=>dispatch({type:"red"})}>Red</button>
        <button onClick={()=>dispatch({type:"yellow"})}>Yellow</button>
        <button onClick={()=>dispatch({type:"green"})}>Green</button>
        </>
    )
}
export default ReducerTraffic;