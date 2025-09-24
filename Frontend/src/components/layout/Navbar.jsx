import { Link } from "react-router" 
import './Section.css';

const Navbar = () => {
  

  return (
    <>
         <nav className="navbar">
          <ul>
            <li><a href="#explore">Explore Creations</a></li>
            <li><a href="#why-us">Why Us</a></li>
          </ul>
          <div className="flex items-center gap-100">
           <div className="logo-container">
           
            <img src="../src/assets/logo.png" alt="Logo" className="h-6" />
          </div>
          </div>
          <div className="flex items-center gap-4">
          <div className="bg-black text-black flex justify-between items-center px-10 py-6"></div>
        
<Link to="/Login">
  <button className="bg-yellow-300 text-black font-semibold py-2 px-4 rounded-full hover:bg-yellow-300 transition">
    Login
  </button>
</Link>

<button className="bg-yellow-300 text-black font-semibold py-2 px-4 rounded-full ml-4 hover:bg-yellow-300 transition">
  Join as creator
</button>
            
         </div>
           
      
           </nav>
       
      
    </>
  )
}


export default Navbar