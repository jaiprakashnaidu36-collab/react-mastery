import {createSlice , nanoid} from '@reduxjs/toolkit'

const initialState = {
    todo : [{id:1 , text : "Hello World"}]
}

export const Todoslice = createSlice({
    name : 'todo',
    initialState,
    reducers : {
        addTodo : (state , action)=>{
            const todo = {
                id : nanoid(),
                text : action.payload.text
                // payload is a object 
            }
            state.todo.push(todo)
        },
        removeTodo : (state , action)=>{
            state.todo = state.todo.filter((todo)=>
                todo.id != action.payload
            )
        },
        updateTodo : (state , action)=>{
            const todo = state.todo.find((i) =>i.id === action.payload.id)
                if(todo){    
                    i.text = action.payload.text
                }
            }
        },
    }
)

export const {addTodo , removeTodo , updateTodo} = Todoslice.actions 
export default  Todoslice.reducer
