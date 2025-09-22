import React from "react";

function Todo() {
    const [task, settask] = React.useState([]);
    const [task1, settask1] = React.useState("");

    const addtask = () => {
        if (!task1) {
            alert("Please enter a task!");
            return;
        }
        else {
            settask([...task, { text: task1, completed: false }])
            settask1("")
        }
    }

    const completed = (index) => {
        const newtask = [...task];
        newtask[index].completed = !newtask[index].completed;
        settask(newtask);
    };

    const remove = () => {
        const newTasks = task.filter((q) => !q.completed);
        settask(newTasks);
    };
    return (
        <div>
            <div style={{ padding: "10px", maxWidth: "500px", margin: "auto" }} >

                <h1>Todo Tasks</h1>

                <div style={{ marginBottom: "10px" }}>

                    <input type="text" value={task1} placeholder="Enter The Task" onChange={(e) => {
                        settask1(e.target.value)
                    }} style={{ padding: "10px", width: "60 %" }} />


                    <button type="submit" onClick={addtask}>Add Task</button>
                </div>


                <ul style={{ liststyle: "none", padding: 0 }}>
                    {
                        task.map((task, index) => (
                            <li key={index} style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "8px",
                            }}>

                                <input type="checkbox" checked={task.completed} onChange={(e) => { completed(index) }}
                                    style={{ marginRight: "10px" }} />

                                <span>{task.text}</span>

                                <button onClick={() => remove(index)}>Delete</button>
                            </li>
                        ))}
                </ul>
            </div>
        </div>
    )
}
export default Todo;



// import React, { useState } from "react";

// function Todo(){
//     const[val,setVal] = useState({})
//     const[arr,setArr] = useState([])
//     const handleOnChange = (e) => {
//         setVal({
//             ...val,
//             tStatus:"Pending",
//             [e.target.name]:e.target.value
//         })
//     }
//     const handleOnClick = () => {
//         console.log(arr)
//         setArr([
//             ...arr,
//             val
//         ])
//         setVal({})
//     }
//     const handleRemove = (name) => {
//         setArr((prevArr)=>{
//             const findVal = prevArr.findIndex((val)=>val.tName===name)
//             if(findVal === -1) return prevArr
//             const newArr = [...prevArr]
//             newArr.splice(findVal,1)
//             return newArr
//         })
//     }
//     const handleOnCheck = (name) => {
//         console.log(arr)
//         setArr((prevArr)=>
//             prevArr.map((val)=>{
//                 if(val.tName === name){
//                    return {
//                         ...val,
//                         tStatus : val.tStatus == "Pending" ? "Completed" : "Pending"
//                    }
//                 }
//                 return val
//             })
//         )
//     }
//     return(
//         <div>
//             <h3>Task Name : </h3>
//             <input type="text" name="tName" value={val.tName?val.tName:''} onChange={((e)=>{
//                 handleOnChange(e)
//             })}/>
//             <br/>
//             <h3>Task Duration : </h3>
//             <input type="number" name="tDuration" value={val.tDuration?val.tDuration:''} onChange={((e)=>{
//                 handleOnChange(e)
//             })}/>
//             <br/>
//             <hr/>
//             <button onClick={(()=>{
//                 handleOnClick()
//             })}>Add Task</button>
//             <table>
//                 <tr>
//                     <th>Task Name</th>
//                     <th>Task Duration</th>
//                     <th>Actions</th>
//                     <th>Status</th>
//                 </tr>
//                 {
//                     arr.map((val,idx)=>(
//                         <tr key={idx}>
//                             <td>{val.tName}</td>
//                             <td>{val.tDuration}</td>
//                             <td><button onClick={(()=>{
//                                 handleRemove(val.tName)
//                             })}>Remove</button></td>
//                             <td><button onClick={(()=>{
//                                 handleOnCheck(val.tName)
//                             })}>{val.tStatus}</button></td>
//                         </tr>
//                     ))
//                 }
//             </table>
//         </div>
//     )
// }

// export default Todo