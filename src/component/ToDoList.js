import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToDoCard from './toDoCard';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { v4 as uuidv4 } from 'uuid';
import { useState,useContext,useEffect } from 'react';
import { TodosContext } from '../contexts/todosContext';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import Box from '@mui/material/Box';



export default function ToDoList(){
  
const {todos, setTodos}=useContext(TodosContext);

const [titleInput,setTitleInput]=useState("");
const [displayTodoType,setDisplayTodoType]=useState("all");

  const completedTodos=todos.filter((t)=>{
  return t.isCompleted;
  })
  const notCompletedTodos=todos.filter((t)=>{
  return !t.isCompleted;
  })


  let todosToBeDisplayed=todos

  if(displayTodoType==="completed"){
    todosToBeDisplayed=completedTodos;
  }else if(displayTodoType==="notCompleted"){
    todosToBeDisplayed=notCompletedTodos;
  }
  const toDoJsx = todosToBeDisplayed.map((t)=>{
    return<ToDoCard key={uuidv4()} todo={t} />
  });

  
  function changeDisplayTodoType(e){
    setDisplayTodoType(e.target.value);
  };
  
  
  




        // **************************useEffect***********************************

  //ال use effect بنعمله كول بكل تغيير بصير على الstates بالاضافه على بدايه الصفحه 
  useEffect(()=>{
  
    const storgeTodos=JSON.parse(localStorage.getItem("todos") )??[];// ال ?? هاي عشان اذا ما كان في داتا باللوكل ستورج ما يطلعلي ايرور ويخليها فاضيه مصفوفه
  setTodos(storgeTodos);

  },[]);//بهذا السطر بقدر احدد متى يعمل كول للuse effect واذا تركتها فاضيه يعني بس وقت ال load 

          // **************************useEffect***********************************



  function handleAddClick(){
    const newTodo={
    id : uuidv4(), 
    title :titleInput, 
    details : " عنوان ",
    isCompleted :false
    }

        setTodos([...todos,newTodo]);
    
        // **************************localStroge***********************************
        //{استخدمت ال لوكل ستورج عشان احفظ الداتا الي بضيفها عشان لما اعمل ريريندر للصفحه ما تروح الداتا الي ضفتها عشان هيك استخدمتها بعد اي تغيير بصير بالصفحه }
        localStorage.setItem("todos",JSON.stringify([...todos,newTodo]));// stringify حول اللى جواها لنص
        setTitleInput("");  
  }

  
  
  //لو ضفت مهمه مثلا وبعد ما اعمل reload للصفحه بدي اجيبها من اللوكل ستورج بهذا الشكل فالموقع عشان بعمل ريريندر لحاله عشان يشغل السيت تودوز ف رح يدخل بحاله انفيني لوب ومش احسن تجربه مستخدم اعملله كبسه مثلا واحط هاي الاسطر داخل فانكشن بس يكبس الكبسه يجيبله الداتا الي حفظتها سابقا  من اللوكل ستورج ف عشان هيك بنستخدم اليوز افكت
  // const storgeTodos=JSON.parse(localStorage.getItem("todos") );
  // setTodos(storgeTodos);



    return(
      <Container maxWidth="sm" >
            <Card style={{maxHeight:"80vh", overflow:"scroll"}}>
                <Typography variant='h2'>
        مهامي             
                </Typography>
                    
            <Divider/>

            {/* BUTTONS  */}
            <ToggleButtonGroup 
            value={displayTodoType} 
            onChange={changeDisplayTodoType}
            variant="outlined"
            aria-label="Basic button group"
            color="primary"
            style={{marginTop:"20px"}}
            exclusive
            >
              
                <ToggleButton value="notCompleted">غير منجز</ToggleButton>
                <ToggleButton value="completed">المنجز</ToggleButton>
                <ToggleButton value="all">الكل</ToggleButton>
            </ToggleButtonGroup>
            {/* BUTTONS  */}



            {toDoJsx}


            {/* ADD NEW TO DO  */}
  <Box sx={{ display: 'flex', gap: 2, mt: 2, px: 2, alignItems: 'center' }}>

      <Button
        variant="contained"
        onClick={handleAddClick}
        sx={{ minWidth: 120,
          height:"100%",
           bgcolor: 'primary', '&:hover': { bgcolor: '78909c' } 
          }}
          disabled={titleInput.trim()===""} //  titleInput.length===0  هاي لو الواحد ضاف space بشيل ال disable عشان هيك ال trim افضل  
      >
        اضافه
      </Button>
        
        
      <TextField
        value={titleInput}
        onChange={(e) => setTitleInput(e.target.value)}
        label="عنوان المهمه"
        variant="outlined"
        sx={{ flex: 1 }}            
      />

  
</Box>

            </Card>
        </Container>

    )
}