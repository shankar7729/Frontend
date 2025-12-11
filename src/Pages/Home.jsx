import React from 'react'
import './Signup.css'
import { GoHomeFill } from "react-icons/go";
import { FiSearch } from "react-icons/fi";
import { FiMessageSquare } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineCreateNewFolder } from "react-icons/md";
import { CgProfile } from "react-icons/cg";


const Home = () => {
  return (
    <div id="Page">
       <div id="NavigationBox">
        <div id="LogoBox"></div>
                <div id="AboutBox">
                    <h4><GoHomeFill size={20} color="black"/>Home</h4>
                    <h4><FiSearch size={20} color="black" />Explore</h4>
                    <h4><FiMessageSquare size={20} color="black" />Messages</h4>
                    <h4><FaRegHeart size={20} color="black" />Notifications</h4>
                    <h4><MdOutlineCreateNewFolder size={20} color="black" />Create</h4>
                </div>
                <div id="ProfileBox">
                    <h4><CgProfile size={20} color="black" />Profile</h4>
                </div>
       </div>
       <div id="SecondPhase">
        <div id="stories">
             <div id="album1"><h5>Anand</h5></div>
             <div id="album2"><h5>Ramesh</h5></div>
             <div id="album3"><h5>Abhiram</h5></div>
             <div id="album4"><h5>Rahul</h5></div>
             <div id="album5"><h5>Sanju</h5></div>
             <div id="album6"><h5>Shankar</h5></div>
        </div>
        <div id="posts">
            <div id="top">
                <div id="pro">
                    <div class="ball"></div>
                    <div class="details">
                        <h4>Hello_Vizag</h4>
                    </div>
                </div>
                <div id="post"></div>
            </div>
        </div>
       </div>
       <div id="ThirdPhase">
        <div id="name">
         <div id="sug1"><h4>Suresh</h4></div>
         <div id="tag"><p>Suresh Jay</p></div>
         <div id="switch"><h4>Switch</h4></div>

         <div id="text"><h4>Suggested For You</h4></div>
         <div id="see"><p>See All</p></div>

         <div id="s1"><h4>Anand</h4></div>
         <div id="s1a"><p>Anand Charley</p></div>
         <div id="s1c"><p>Follow</p></div>

         <div id="s2"><h4>Ramesh</h4></div>
         <div id="s2a"><p>Ramesh Patnayak</p></div>
         <div id="s2c"><p>Follow</p></div>

         <div id="s3"><h4>Abhiram</h4></div>
         <div id="s3a"><p>Abhiram Jeswak</p></div>
         <div id="s3c"><p>Follow</p></div>

         <div id="s4"><h4>Sambhav</h4></div>
         <div id="s4a"><p>Amarey</p></div>
         <div id="s4c"><p>Follow</p></div>

         <div id="s5"><h4>Alloney</h4></div>
         <div id="s5a"><p>Abhishek</p></div>
         <div id="s5c"><p>Follow</p></div>

         <div id="Footer"><p>About, Help, Press, API, Jobs, Privacy, Terms, Locations, Language, and the copyright "© 2025 INSTAGRAM FROM META".</p></div>
        </div>
        
        
       </div>
    </div>
  )
}

export default Home
