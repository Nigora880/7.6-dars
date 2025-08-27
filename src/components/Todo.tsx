import { useReducer, type FormEvent } from "react"

interface TodoType {
id:number,
value:string | null
}
function reducerFn(state: TodoType[], action: {type: "ADD_TODO" | "EDIT_TODO" | "DELETE", payload:any}){
  switch(action.type){
    case "ADD_TODO": {
      return[...state, action.payload]
    }
    case "DELETE":{
      state.splice(action.payload, 1)
      return [...state]
    }
    case "EDIT_TODO":{
      let newValue = prompt(action.payload.value)
      const findData = state.find(item => item.id == action.payload.id)
      if(findData) findData.value = newValue
      return [...state]
    }
    default: {
      return state
    }
  }
}
const App = () => {
  const [todos, dispatch] = useReducer(reducerFn, [])
  function handleSubmit(e: FormEvent<HTMLFormElement>){
    e.preventDefault()
    const data = {
      id:todos.length + 1,
      value: (e.target as HTMLFormElement).todo.value
    }
    dispatch({ type: "ADD_TODO", payload: data });
    (e.target as HTMLFormElement).reset()
  }
  return (
    <div>
      <form onSubmit={handleSubmit} autoComplete="off" className="w-[500px] flex items-center gap-2 justify-between p-2 rounded-2xl bg-slate-2xl bg-slate-400 mx-auto mt-5">
        <input className="p-2 rounded-2xl w-[80%] bg-white outline-none" type="text" name="todo" placeholder="enter todo"/>
        <button className="bg-green-200 text-white font-medium w-[20%] p-2 rounded-2xl">Create</button>
      </form>
      <ul className="w-[500px] flex items-center flex-col gap-2 justify-between p-2 rounded-2xl bg-slate-400 mx-auto mt-2">
        {todos.map((item: TodoType, index:number) => (
          <li key={item.id} className="bg-white p-2 rounded-2xl flex items-center justify-between w-full">
            <p className="w-[80%]">{item.value}</p>
            <div className="flex gap-2">
              <button onClick={() => dispatch({type:"EDIT_TODO", payload:item})} className="bg-violet-200 text-white p-2 cursor-pointer rounded-2xl">Edit</button>
              <button onClick={() => dispatch({type:"DELETE", payload:item})} className="bg-blue-200 text-white p-2 cursor-pointer rounded-2xl">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App

