import { useReducer } from "react";

type todoAction = 
  | {type: 'ADD'; title: string} 
  | {type: 'TOGGLE'; id: number} 
  | {type: 'DELETE'; id: number} 
  | {type: 'TICK'} 

type Todo = {
  id: number;
  title: string;
  done: boolean;
};

type todoState = Todo[];

const initialState:todoState = [{id: 1, title: 'test', done: false}] 

const todoReducer = (state: todoState, action: todoAction): 
todoState=> {
  switch(action.type){
    case 'ADD':
        return [{
            id:state.length + 1,
            title: action.title,
            done: false
          },
          ...state]
      case 'TOGGLE':
        return state.map(todo => 
          todo.id === action.id ? {...todo, done: !todo.done} : todo
        )
      case 'DELETE':
        return state.filter(todo =>
          todo.id !== action.id
        )
      default:
        return state
  }
}

export const useTodos = () => {
    const [state,dispatch] = useReducer(todoReducer,initialState)

     function buttonClicked(input: string) {
    dispatch({type: 'ADD', title: input})
  }

  function toggleDone(id: number) {
    dispatch({type: 'TOGGLE', id: id})
  }

  function deleteTodo(id:number){
    dispatch({type: 'DELETE', id: id})
  }

  return {
    state,
    buttonClicked,
    toggleDone,
    deleteTodo
  }
}