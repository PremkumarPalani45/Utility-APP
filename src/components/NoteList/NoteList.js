import { use } from "react";
import "./NoteList.css";
import { useSelector,useDispatch } from "react-redux";
import { deletenote } from "../../redux/reducers/noteReducer";
import { noteSelector } from "../../redux/reducers/noteReducer";

function NoteList() {
    const notes=useSelector(noteSelector);
     const disptach = useDispatch();
  // const todos= store.getState().todos;

  return (
    <div className="container">
    <ul>
      {notes.map((note,index) => (
        <li>
            <p>{note.created_on.toLocaleDateString()}</p>
            <p className="note-content">{note.note}</p>
            <button className="btn btn-danger" onClick={()=>disptach(deletenote(index))}>Delete</button>
            </li>
      ))}
    </ul>
    </div>
  );
}

export default NoteList;
