import { useReducer } from "react"

const initialState={
    count:0
}
function reducer(state,actions){
    switch(actions.type){
        case 'increment':
            return{count: state.count +1}
        case 'decrement':
            return{count:state.count -1}
        default:
            return state
    }
}

function ReducerHook(){
    const[state,actions]=useReducer(reducer,initialState)
    return(
        <>
        <button onClick={()=>{actions({type:'decrement'})}}>-</button>
        {state.count}
        <button onClick={()=>{actions({type:'increment'})}}>+</button>

        </>
        
    )
}
export default ReducerHook;