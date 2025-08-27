
import { useReducer } from "react"

function reducerFn(state:number, action:{type:string, payload?:any}){
  switch(action.type){
    case "DEC":
      return state -= 1
      case "INC":
        return state += 1
        case "TWO_STEP":
          return state += 2
          case "TWO_STEP_BACK":
            return state -= 2
          default:{
            return state
          }
  }
}
const Counter = () => {
  const [state, dispatch] = useReducer(reducerFn, 0)

  return (
    <div className="flex gap-5 text-center mx-auto justify-center items-center p-5">
      <button  className="bg-red-200 text-white p-2 cursor-pointer rounded-2xl" onClick={() => dispatch({type:"TWO_STEP_BACK"})}>Remove 2 step</button>
      <button className="bg-violet-200 text-white p-2 cursor-pointer rounded-2xl" onClick={() => dispatch({type:"DEC"})}>DEC</button>
      <button>{state}</button>
      <button className="bg-blue-200 text-white p-2 cursor-pointer rounded-2xl" onClick={() => dispatch({type:"INC"})}>INC</button>
      <button  className="bg-red-200 text-white p-2 cursor-pointer rounded-2xl" onClick={() => dispatch({type:"TWO_STEP"})}>Add 2 step</button>
    </div>
  )
}

export default Counter