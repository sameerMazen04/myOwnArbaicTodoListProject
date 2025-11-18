import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import { useContext, useState } from 'react';
import { TodosContext } from '../contexts/todosContext';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';




export default function ToDoCard({todo}) {
  

  const {todos,setTodos} = useContext(TodosContext);
  const [showDeleteDialog , setShowDeleteDialog] = useState(false);
  const [showEditDialog , setShowEditDialog] = useState(false);
  const [editToDO , setEditToDo]=useState({title:"", details:""})

// function 


          /* *************  event handlers ********************** */
 //delete 
function handleDeleteClick(){
  setShowDeleteDialog(true);
}
function handleDeleteClose(){
  setShowDeleteDialog(false);
}
function handleDeleteConfirm(){
  const deleteTodos = todos.filter((t)=>{
      if(todo.id===t.id){
        return false;
      }else{
        return true;
      }
      // return t.id != todo.id; 
  })
  setTodos(deleteTodos);
  localStorage.setItem("todos",JSON.stringify(deleteTodos));
  setShowDeleteDialog(false);

}
//8*********************************************************

//     Edit 
function handleEditClick(){
  setShowEditDialog(true);
} 
function handleCloseEdit(){
  setShowEditDialog(false);
}

function handleEditConfirm(){
  const editedTodos = todos.map((t)=>{
  if(t.id===todo.id){
return {...t , title :editToDO.title , details :editToDO.details}  }
else{
  return t;
  }
    });
    setTodos(editedTodos);
      setShowEditDialog(false);
      localStorage.setItem("todos",JSON.stringify(editedTodos));
    }


//00000000000000000000000000000000000000000000000000000000
//Check
function handleCheckClick(){
  const updatedTodos = todos.map((t)=>{
  if(t.id===todo.id){
      t.isCompleted= !t.isCompleted;
  }
  return t;
    });
    setTodos(updatedTodos);
      localStorage.setItem("todos",JSON.stringify(updatedTodos));
    }


              /* *************  event handlers ********************** */


  return (

    <>
    {/*************************** delete dialog *******************/}
     <Dialog
     onClose={handleDeleteClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        style={{direction:"rtl"}}
      >
        <DialogTitle id="alert-dialog-title">
          هل انت متأكد من حذف المهمه؟ 
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            اذا تم الغاء المهمه لن تستطيع الوصول لها مره اخرى
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose} >اغلاق</Button>
          <Button  autoFocus
          onClick={handleDeleteConfirm}>
            احذف المهمه
          </Button>
        </DialogActions>
      </Dialog>

              {/*************************** delete dialog *******************/}

        {/*************************** update dialog *******************/}
        
        <Dialog 
        style={{direction:"rtl"}}
        open={showEditDialog} 
        onClose={handleCloseEdit}>
        <DialogTitle>تعديل المهمه</DialogTitle>
        <DialogContent>
          <DialogContentText>
            عند التعديل لا يمكن العوده للشكل القديم
          </DialogContentText>
          <form>
            <TextField
              autoFocus
              required
              margin="dense"
              label="عنوان المهمه"
              fullWidth
              variant="standard"
              placeholder={todo.title} 
              value={editToDO.title}
              onChange={(e) =>
                setEditToDo({ ...editToDO, title: e.target.value })
              }
            />

            <TextField
              required
              margin="dense"
              label="وصف المهمه"
              fullWidth
              variant="standard"
              placeholder={todo.details}  
              value={editToDO.details}
              onChange={(e) =>
                setEditToDo({ ...editToDO, details: e.target.value })
              }
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEdit}> الغاء</Button>
          <Button onClick={handleEditConfirm}>
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>


        {/*************************** update dialog *******************/}



    <Card
      sx={{
        minWidth: 275,
        backgroundColor: "#283593",
        color: "white",
        marginTop: "20px",
        borderRadius: "10px",
        direction: "rtl", // خلي النص من اليمين لليسار
      }}
      className='toDoCard'
    >
      <CardContent>
        <Grid
          container
          alignItems="center"
          justifyContent="space-between"
          sx={{ direction: "rtl" }}
        >
          {/* النص */}
          <Grid item xs={7}>
            <Typography variant="h5" sx={{ textDecoration:todo.isCompleted?"line-through":"none", fontWeight: "bold" }}>
              {todo.title}
            </Typography>
            <Typography variant="h6"> {todo.details} </Typography>
          </Grid>

          {/* الأيقونة */}
          <Grid item xs={5} display="flex" justifyContent="space-around" alignItems="center" >
            
          
            <IconButton aria-label="delete"
              style={{

                color:todo.isCompleted ?"white":"#8bc34a" ,
                backgroundColor:todo.isCompleted ?"#8bc34a":"white",
                border :"solid green 3px"}}
                className='events-btns'
                
                onClick={()=>{
                  handleCheckClick();
                }}
                >
                    <CheckIcon />
            </IconButton>

             <IconButton aria-label="delete"
              style={{color:"blue" ,
               backgroundColor:"white",
               border :"solid blue 3px"}}
                className='events-btns'
                onClick={handleEditClick}
                >
                    <EditIcon className='events-btns'/>
            </IconButton>


            <IconButton 
            onClick={handleDeleteClick}
            aria-label="delete"
            style={{color:"red" , backgroundColor:"white",
            border :"solid red 3px"}}
             className='events-btns'
             
             >

                    <DeleteIcon className='events-btns'/>

            </IconButton>


          </Grid>
        </Grid>
      </CardContent>
    </Card>
    </>
  );
}
