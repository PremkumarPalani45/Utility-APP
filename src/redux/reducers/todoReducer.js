
// import { ADD_TODO, TOGGLE_TODO } from "../actions/todoActions";

import { createSlice } from "@reduxjs/toolkit"

const initialState={
    todos:[
        {text:"Go to Gym at 6", completed: false},
        {text: "Study at 8", completed: true}
    ]
}

//creating reducer using redux toolkit

 const todoSlice=createSlice({
    name:"todo",
    initialState:initialState,
    reducers:{
        add:(state=initialState, action)=>{
            state.todos.push({text:action.payload,complted:false})
        },
        toggle:(state=initialState, action)=>{
            state.todos.map((todo,i)=>{
                if(i===action.payload){
                    todo.completed=!todo.completed
                }
                return todo;
            })
        }
    }
})

export const todoReducer=todoSlice.reducer;
export const {add,toggle}=todoSlice.actions;
export const todoSelector=state=>state.todoReducer.todos;
// export function todoReducer(state=initialState, action){

//     switch(action.type){
//         case ADD_TODO:
//             return {
//                 ...state,
//                 todos:[
//                     ...state.todos,
//                     {
//                         text:action.text,
//                         completed: false
//                     }
//                 ]
//             }
//         case TOGGLE_TODO:
//             return{
//                 ...state,
//                 todos: state.todos.map((todo, i)=>{
//                     if(i==action.index){
//                         todo.completed=!todo.completed
//                     }
//                     return todo;
//                 })
//             }
//         default:
//             return state;
//     }
// }