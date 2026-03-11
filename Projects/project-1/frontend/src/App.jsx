import { useEffect, useState } from "react";



function App() {

  const [users,setUsers] = useState([]);
  const [dataState, setDataState] = useState("");

  async function GetAllUsers(){
    const response = await fetch('http://localhost:3000/api/v1/users');
    const data = await response.json();
    setUsers(data.users)
  }
 
  return (
    <>
    <h1>users  <button onClick={()=>GetAllUsers()}>Get Users</button></h1>

    
    {users.map((el)=>{
      return <li>{el.name}</li>
    })}

    
    </>

  )

}

export default App
