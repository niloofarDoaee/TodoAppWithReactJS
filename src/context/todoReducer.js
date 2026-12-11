

const todoReducer= (state,action)=>{
  
    switch(action.type){

        //fetch todos
        case 'fetch_start':
            return {...state, fetch:{loading:true , error:null}}
        case 'fetch_success':
            return {...state, todos:action.payload , fetch:{loading:false,error:null}}
        case 'fetch_error':
            return {...state, fetch:{loading:false, error: action.payload}}

        //filter todos
        case 'filter_start':
            return {...state, filter:{loading:true , error:null}}
        case 'filter_success':
            return {...state, todos:action.payload , filter:{loading:false,error:null}}
        case 'filter_error':
            return {...state, filter:{loading:false, error: action.payload}}   
        
        //add todos
        case 'add_start':
            return {...state, add:{loading:true , error:null}}
        case 'add_success':
            return {...state, todos:[ action.payload ,...state.todos] , add:{loading:false,error:null}}
        case 'add_error':
            return {...state, add:{loading:false, error: action.payload}}

        //edit todos
        case 'edit_start':
            return {...state, edit:{loading:true , error:null , id:action.id}}
        case 'edit_success':
            return {...state,
                 todos:state.todos.map((todo)=>{
                  return  todo.id == action.payload.id ? action.payload : todo
            }) 
            , edit:{loading:false,error:null , id:action.id}
        } 
        case 'edit_error':
            return {...state, edit:{loading:false, error: action.payload , id:action.id}}    
        
        
        //delete todos
        case 'delete_start':
            return {...state, delete:{loading:true , error:null, id:action.id}}
        case 'delete_success':
            return {...state, todos:state.todos.filter((todo)=>{
                return todo.id !== action.payload
            }) , delete:{loading:false,error:null , id:action.id}}
        case 'delete_error':
            return {...state, delete:{loading:false, error: action , id:action.id}}    
            

        default :
         return state    
    }

}

export default todoReducer;