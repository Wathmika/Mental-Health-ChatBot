import React, {useState} from "react";

function ToDoList(){

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask(){

        if(newTask.trim() !== ""){
            setTasks(t => [...t, newTask]);
            setNewTask("");
        }
        
    }

    function deleteTask(){
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function moveTaskUp(index){

    }

    function moveTaskDown(index){

    }

    return(<div>

        <h1>To Do List</h1>
        <input type="text" 
        placeholder="Enter a task..."
        value={newTask}
        onChange={handleInputChange}/>

        <button className="add=button"
        onClick={addTask}>
            Add
        </button>

        <ol>
            {tasks.map((task, index) => 
            <li key={index}>
                <span className="text">{task}</span>
                    <button onClick={deleteTask}>
                    Delete
                </button>
            </li>)}
        </ol>
    </div>);

}

export default ToDoList