import {
  faFacebook,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dropdown, DropdownItem } from "flowbite-react";

import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [isToken, setIsToken] = useState(false);
  const [userDP,setUserDP]=useState("")
  const navigate=useNavigate()

  useEffect(() => {
    
      let token = localStorage.getItem("token");
      let userData=JSON.parse(localStorage.getItem('user'))

      if (token&&userData) {
        setIsToken(true);
        setUserDP(userData.profilePic)
      } else {
        setIsToken(false);
        setUserDP("")
      }
    
  }, [isToken]);

  const handleLogout=()=>{
    localStorage.clear()
    setIsToken(false)
    setUserDP("")
    navigate('/')
  }

  return (
    <>
      <div className="flex justify-between items-center p-3">
        <img
          className="w-13 ms-5"
          src="https://openclipart.org/image/800px/svg_to_png/275692/1489798288.png"
          alt=""
        />

        <h1 className="text-3xl  font-semibold ms-25">BOOK STORE</h1>
        <div className=" flex gap-2 me-5 items-center">
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon icon={faXTwitter} />
          <FontAwesomeIcon icon={faFacebook} />

          {
            isToken ? <Dropdown inline label={
              userDP.length>0? <img className="w-10 rounded-full" src={userDP} alt="" />: <img className="w-10 rounded-full" src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAxL3JtNjA5LXNvbGlkaWNvbi13LTAwMi1wLnBuZw.png" alt="" />
            } dismissOnClick={false}>
            <DropdownItem><Link to={'/profile'}>Profile</Link></DropdownItem>
           
            <DropdownItem onClick={handleLogout}>Sign out</DropdownItem>
          </Dropdown>:<Link className="border-2 p-2 rounded-md ms-2" to={"/login"}>
            <FontAwesomeIcon icon={faUser} />
            Login
          </Link>
          }

          
        </div>
      </div>

      <div className="bg-gray-900 text-white flex justify-center gap-10 p-3">
        <Link to={"/"}>Home</Link>
        <Link to={"/books"}>Books</Link>
        <Link to={"/career"}>Career</Link>
        <Link to={"/contact"}>Contact</Link>
      </div>
    </>
  );
};

export default Header;
