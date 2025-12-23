
import {useState}from "react"
import './App.css'
function App(){
const [nightThem,setNightThem]=useState(false)
const switchTheme=()=>{
    setNightThem(!nightThem);
}
const appStyle ={
    height:"100vh",
    backgroundColor:nightThem?"#222":"white",
    color:nightThem?"white":"black",
    display:"flex",
    flexDirection:"column",
    alignItems:"center",
    justifyContent:"center"
}
return (
    <div style={appStyle}>
        <h1>{nightThem?"Night mode":"light mode"}</h1>
        <button onClick={switchTheme}>switch theme</button>
    </div>
);
};
export default App;

