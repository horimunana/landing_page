import { HiMenu, HiX } from "react-icons/hi";
import { navLink } from "../..";
import logo from "../../assets/images/title_header.png";
import "./nav_bar.css";
import { useState } from "react";
// const logo = "";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  
   function handleToogle(){
      setIsOpen(true)
   }
   function handleClose(){
      setIsOpen(false)
   }

  return (
    <div className="nav_bar_header">
      <div className="header">
        <img src={logo} alt="logo" />

        <div className="nav_link">
          <ul>
            {navLink.map((nav, index) => (
              <li key={index}>
                <a href="#">{nav}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="container_btn">
          <button className="btn btn_login">Login</button>
          <button className="btn btn_signup">Sign up</button>
        </div>
        <div className="menu_bar">
          {!isOpen?<HiMenu size={28} color="#636161" onClick={handleToogle}/>:<HiX size={28} color="#636161" onClick={handleClose} />}
        </div>
        {/* header menu bar */}

       {isOpen && <div className="positioned_header">
         
          <div className="nav_link_mobile">
            <ul>
              {navLink.map((nav, index) => (
                <li key={index} onClick={handleClose}>
                  <a href="#">{nav}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="container_btn_mobile">
            <button className="btn_m btn_login_m">Login</button>
            <button className="btn_m btn_signup_m">Sign up</button>
          </div>
        </div>
          }
      </div>
    </div>
  );
}

export default NavBar;
