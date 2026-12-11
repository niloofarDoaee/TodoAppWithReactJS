import { useContext } from "react";
import TodoContext from "../../context/TodoContext";
import Loading from './../Loading';


function UpdateTodo({todo}){
    const {state, editTodo}=useContext(TodoContext);

    const handleEdit=async ()=>{
       await editTodo(todo)
    }



    return(
        <>
         {state.edit.loading && state.edit.id === todo.id ? <Loading/> : (
            <i
           onClick={handleEdit}
           className={`${todo.completed ? 'bi bi-check2-all'
            : 'bi bi-check2'} text-2xl cursor-pointer`}></i>
         )}
          
        </>
    )
}

export default UpdateTodo;