import { FcLike,FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify";
export default function Card(props){
    const {course,likedSongs,setLikedSongs}=props;
    
    function handleLike(id){
        if(likedSongs.includes(id)){
            setLikedSongs((prev)=>prev.filter((cid)=>cid!=id));
            toast.warning("Like removed");
        }
        else{
            // likedcourse is empty
            if(likedSongs.length==0) setLikedSongs([id]);
            else setLikedSongs((prev)=>[...prev,id]);
            toast.success("Like added");
        }
    }
    return(
        <div>
            <img src={course.image.url} className="course-img"></img>
           <button onClick={()=>handleLike(course.id)}>
             {likedSongs.includes(course.id)? (<FcLike/>): (<FcLikePlaceholder/>)}
           </button>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
        </div>
    )
}