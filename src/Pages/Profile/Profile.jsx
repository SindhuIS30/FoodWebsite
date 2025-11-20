import React,{useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import './Profile.css';

//import Wishlist from '../Wishlist';

const Profile = () => {
    const [name, setName] = useState("");

    useEffect(() =>{
        const storedName = localStorage.getItem("userName");
        if(storedName){
            setName(storedName);
        }
    },[]);

  const handleSave = () => {
    if (name.trim() === ""){
        alert("Please enter your name");
        return;
    }
    localStorage.setItem("userName", name);
    alert("Name saved successfully!");
  };
   
  function handleLogout(){
    localStorage.removeItem("userName");
    setName("");
    alert("Logged out successfully!");
  }

  return (
    <div className="ProfileContainer">
      <h2>User Profile</h2>
      <div>
        {name && ( 
        <p>Hello, <b>{name}</b>! Welcome back</p>
      )}
      
      <div className="Profile-card">
        <label>Name
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}
      placeholder="Your name.."/>
      </label>
      <label>
        Email:
        <input type="email" placeholder="Your email.."  />
      </label>
      <label>
        Phone Number:
        <input type="telephone" placeholder="Your phone number.."  />
      </label>
      <button onClick={handleSave}>Save</button>
       <button onClick = {handleLogout}>Logout</button>
      </div>
      
      <div className='Buttons'>
          <Link to="/order"><button>Orders</button></Link>
          <Link to="/wishlist"><button>Wishlist</button></Link>
      </div>
     
      </div>
       
    </div>
  )
}

export default Profile
