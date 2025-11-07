export const ADD_NOTE='Add_Note';
export const DELETE_NOTE='Delete_Note';

//action creators

export const add_note=(note)=>({note,type:ADD_NOTE});
export const delete_note=(index)=>({index,type:DELETE_NOTE});
