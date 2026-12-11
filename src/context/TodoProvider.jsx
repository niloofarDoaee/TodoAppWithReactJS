import { useReducer } from "react";
import TodoContext from "./TodoContext";
import todoReducer from "./todoReducer";
import { toast } from "react-toastify";


function TodoProvider({children}){

    const initialState={
        todos:[],
        fetch:{loading:false, error:null},
        filter:{loading:false, error:null},
        add:{loading:false, error:null},
        edit:{loading:false, error:null,id:null},
        delete:{loading:false, error:null,id:null},

    }

    const [state,dispatch]=useReducer(todoReducer,initialState);

    const fetchTodos= async ()=>{

        dispatch({type:'fetch_start'})
        try {
            const res=await fetch('https://jsonplaceholder.typicode.com/todos')
            if(!res.ok){
                throw new Error(`failed to fetch data!, HTTP status:${res.status}`)
            }
            const data=await res.json();
            
            dispatch({type:'fetch_success', payload: data})


        } catch (error) {
            // console.log(error.message);
            dispatch({type:'fetch_error', payload: error.message})
            
        }
    }


    const  filterTodos= async (count)=>{

        dispatch({type:'filter_start'})
        try {
            console.log(`https://jsonplaceholder.typicode.com/todos${count === "all" ? "" : `?_limit=${count}`}`);
            
            const res=await fetch(`https://jsonplaceholder.typicode.com/todos${count === "all" ? "" : `?_limit=${count}`}`)
            if(!res.ok){
                throw new Error(`failed to filter data!, HTTP status:${res.status}`)
            }
            const data=await res.json();
            dispatch({type:'filter_success', payload: data})


        } catch (error) {
            // console.log(error.message);
            dispatch({type:'filter_error', payload: error.message})
            
        }
    }

    const addTodo= async (title)=>{
        dispatch({type:'add_start'})
        try {
            const res=await fetch('https://jsonplaceholder.typicode.com/todos',{
             method:"POST",
             body:JSON.stringify({title: title , completed: false}),
             headers:{
                "Content-Type":"application/json; charset=UTF-8",
             },
             
            })
            if(!res.ok){
                throw new Error(`failed to Post data! HTTP status:${res.status}`)
            }

            const data=await res.json();
            console.log(data);
            
            dispatch({
                type:'add_success',
                payload:{...data, id:Math.random().toString(36).slice(2,-1)}
            })

            toast.success("Todo Added")


        } catch (error) {
            // console.log(error.message);
            dispatch({type:'add_error', payload: error.message})
            
        }
    }

    const editTodo= async (todo)=>{


        dispatch({type:'edit_start', id:todo.id})

        try {
            const res=await fetch(`https://jsonplaceholder.typicode.com/todos/${todo.id}`,{
             method:"PUT",
             body:JSON.stringify({title: todo.title , completed:!todo.completed}),
             headers:{
                "Content-Type":"application/json; charset=UTF-8",
             },
             
             
            })
            if(!res.ok){
                throw new Error(`failed to Put data! HTTP status:${res.status}`)
            }
            const data=await res.json();
            console.log(data);
            
            
            dispatch({type:'edit_success', payload:data , id:todo.id})

            toast.success("Todo Updated")


        } catch (error) {
            // console.log(error.message);
            dispatch({type:'edit_error', payload: error.message , id:todo.id})
            toast.error(error.message)
            
        }
    }

    const deleteTodo= async (todoId)=>{

        dispatch({type:'delete_start', id:todoId})

        try {
            const res=await fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`,{
             method:"DELETE"
             
            })
            if(!res.ok){
                throw new Error(`failed to Delete request! HTTP status:${res.status}`)
            }
            const data=await res.json();
            console.log(data);
            
            
            dispatch({type:'delete_success', payload:todoId})

            toast.warning("Todo Deleted")


        } catch (error) {
            // console.log(error.message);
            dispatch({type:'delete_error', payload: error.message , id:todoId})
            toast.error(error.message)
            
        }
    }

    



    return(
        <TodoContext.Provider value={{state,dispatch,fetchTodos,filterTodos,addTodo,editTodo,deleteTodo}}>
          {children}
        </TodoContext.Provider>
    )
}


export default TodoProvider;