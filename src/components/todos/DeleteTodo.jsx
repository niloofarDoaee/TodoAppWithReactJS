import { useContext } from "react";
import TodoContext from "../../context/TodoContext";
import Loading from "../Loading";


function DeleteTodo({todoId}){

    const {state, deleteTodo}=useContext(TodoContext);

    const handleDelete = async ()=>{
        await  deleteTodo(todoId)
    }

    return(
      <>
        {state.delete.loading && state.delete.id === todoId ? <Loading/> :(
           <i onClick={handleDelete}
         className="bi bi-trash3 cursor-pointer"></i>
        )}
        
      </>
    )
}

export default DeleteTodo;