import { useState,useEffect } from 'react'
import './App.css'
import Nav from "./components/Nav";
import {filterData} from "./data";
import apiUrl from "./data"
import FilterData from './components/FilterData';
import Cards from './components/Cards';
function App() {
  const [courses,setCourses]=useState([]);
  const [loading,setloading]=useState(false);
  const [category,setCategory]=useState("All");

  async function fetchData(){
    setloading(true);
    try{
      
      let response = await fetch(apiUrl);
      let output = await response.json();
      console.log(output);
      setCourses(output.data);
      console.log(courses);
    }
    catch(err){
      console.log(err.message);
    }
    setloading(false);
  }

  
  useEffect(()=>{fetchData()},[])

  return (
    <div>
      <div>
        <Nav/>
      </div>
      <div>
        <FilterData filterData={filterData} category={category} setCategory={setCategory}/>
      </div>
      <div>
        <Cards courses={courses} category={category} />
      </div>
    </div>
    
  )
}

export default App
