import Card from "./Card"
import {useState} from "react";
import { FcLike, FcLikePlaceholder } from "react-icons/fc";
export default function Cards(props){
    let courses=props.courses;
    let category=props.category;
    const [likedSongs,setLikedSongs]=useState([]);
    function getCourses(){
        if(category==="All"){
        let allCourses=[];
        Object.values(courses).forEach((array)=>{array.forEach((courseData)=>{allCourses.push(courseData)})});
        return allCourses;
        }
        else{
            return courses[category];
        }
    }
    return(
        <div>
          { 
            getCourses().map((course)=>(
                <Card key={course.id} course={course} likedSongs={likedSongs} setLikedSongs={setLikedSongs }/>
            ))
            
          }  
        </div>
    )
}