import './App.css';
import ToDoList from './component/ToDoList';
import { createTheme,ThemeProvider } from '@mui/material/styles';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import {TodosContext} from './contexts/todosContext' 


const theme = createTheme({
  typography:{
    fontFamily:["FontRakkas"]
  },palette:{
    primary:{
      main:"#455a64"
    }
  }
})

 const initalTodos = [{
      id : uuidv4(), 
      title :"المهمه الاولى", 
      details : " عنوان فرعي",
      isCompleted :false
    },{
      id : uuidv4(), 
      title :"المهمه الثانيه", 
      details : " عنوان فرعي",
      isCompleted :false
    },{
      id : uuidv4(), 
      title :"المهمه الثالثه", 
      details : " عنوان فرعي ",
      isCompleted :false
    },
  ];
function App() {
 

  const [todos,setTodos]=useState(initalTodos);
  
  return (
    <ThemeProvider theme={theme}>
    <div className="App" 
    
    style={{display:"flex", justifyContent:"center",
     alignItems:"center" ,
     height:"100vh"}}>
      

      <TodosContext.Provider value={{todos:todos , setTodos:setTodos}}>
      <ToDoList/>
      </TodosContext.Provider>
    </div>
    </ThemeProvider>
  );
}

export default App;
