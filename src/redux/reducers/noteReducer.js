// import _default from "react-redux/es/components/connect";
// import { ADD_NOTE,DELETE_NOTE } from "../actions/noteActions";

import { createSlice } from "@reduxjs/toolkit"

const initialState={
    notes:[
        {note:"Someone is there", created_on:new Date()},
        {note: "text is an impossible thing", created_on:new Date()}
    ]
}


// notereducer using redux toolkit


export const noteSlice=createSlice({
    name:"notes",
    initialState:initialState,
    reducers:{
        addnote:(state=initialState,action)=>{
            state.notes.push({note:action.payload,created_on:new Date()})
        },
        deletenote:(state=initialState, action)=>{
            state.notes=state.notes.filter((note,i)=>i===action.payload);
            

        }

        
    }
})

export const noteReducer=noteSlice.reducer;
export const {addnote,deletenote}=noteSlice.actions;
export const noteSelector=state=>state.noteReducer.notes;
// export function noteReducer(state=initialState,action){
//     switch(action.type){
//         case ADD_NOTE:
//             return{
//                 ...state,notes:[...state.notes,{note:action.note,created_on:new Date()}]
//             }

//         case DELETE_NOTE:
//             return{
//                 ...state,notes:[...state.notes.filter((note,i)=>i!==action.index)]
//             }
//         default:
//             return state;
//     }
// }
