import { filterData } from "../data";

export default function FilterData(props){
    const {filterData,category,setCategory} = props;

    return(
        <div>
            
            {filterData.map((data)=>(<button 
            key={data.id} onClick={()=>setCategory(data.title)}>{data.title}</button>))} 
              
        </div>
    )
}