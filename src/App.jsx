import { useState } from 'react'


function App() {
  const [studentList, setStudentList] = useState([]);
  const [name,setName]=useState("");
  const [age,setAge]=useState("");
  const [grade,setGrade]=useState("");
  const handleSubmit=(e)=>{
    e.preventDefault();
    const id=Date.now();
    setStudentList((prev) => [
      ...prev,
      {
        name,
        age,
        grade,
        id
      }
    ]);
    setName("");
    setAge("");
    setGrade("");
  }
  const handleClear=()=>{
    setName("");
    setAge("");
    setGrade("");
  }
  const removeStudent=(id)=>{
    const data=studentList.filter((ele)=>ele.id!==id);
    setStudentList(data);
  }

  return (
   <div className='bg-gray-400 place-items-center flex flex-row w-full h-[100vh] justify-center'>
    <div className='bg-white p-5 rounded place-items-center'>
      <h1 className='font-bold text-2xl m-2'>Student Entry Form</h1>
      <h3 className='text-gray-400 m-2'>Add students and review the list below.</h3>
      <form onSubmit={(e)=>handleSubmit(e)}>
        <div className='flex md:flex-row flex-col gap-3 m-2'>
          <div className='flex flex-col'>
            <label htmlFor="name">Name</label>
            <input type="text"  name='name' id='name'
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder='e.g. MS Dhoni' className='border border-gray-300 rounded p-2'   required/>
          </div>
          <div className='flex flex-col'>
            <label htmlFor="age">Age</label>
            <input type="number"  name='age' id='age' 
             value={age}
            onChange={(e)=>setAge(e.target.value)}
            placeholder='e.g. 14' className='border border-gray-300 rounded p-2'   required/>
          </div>
          <div className='flex flex-col'>
            <label htmlFor="grade">Grade</label>
            <select name="grade" id="grade"
             value={grade}
            onChange={(e)=>setGrade(e.target.value)}
            placeholder="Select grade" className='border border-gray-300 rounded p-2'   required>
              <option value="" selected disabled>Select grade</option>
              <option value="5">Class 5</option>
              <option value="6">Class 6</option>
              <option value="7">Class 7</option>
              <option value="8">Class 8</option>
              <option value="9">Class 9</option>
              <option value="10">Class 10</option>
            </select>
            
          </div>
        </div>
        <div className='flex flex-row gap-3 m-2'>
          <div className='flex flex-col'>
            <button className='bg-blue-600 text-white p-3 rounded cursor-pointer' 
            type='submit'>
              Add Student
            </button>
          </div>
          <div className='flex flex-col'>
            <button type='button' className='border border-gray-500 p-3 rounded cursor-pointer' 
            onClick={handleClear}>
              Clear
            </button>
          </div>
        
        </div>
      </form>

      <div className='mt-2 w-full '>
        {studentList.length===0?
        <div className='border border-gray-400 p-3 text-center rounded'>
          No students added yet.
        </div>:<div className="w-full overflow-x-auto mt-5">
  <table className="w-full min-w-[500px] border-collapse border border-gray-300">

    <thead className="bg-gray-100">
      <tr>
        <th className="border border-gray-300 p-3 text-left">Name</th>
        <th className="border border-gray-300 p-3 text-left">Age</th>
        <th className="border border-gray-300 p-3 text-left">Grade</th>
        <th className="border border-gray-300 p-3 text-center">Action</th>
      </tr>
    </thead>

    <tbody>
      {studentList.map((ele) => (
        <tr key={ele.id} className="hover:bg-gray-50">
          <td className="border border-gray-300 p-3">{ele.name}</td>
          <td className="border border-gray-300 p-3">{ele.age}</td>
          <td className="border border-gray-300 p-3">{ele.grade}</td>
          <td className="border border-gray-300 p-3 text-center">
            <button
              onClick={() => removeStudent(ele.id)}
              className="bg-red-100 text-red-600 cursor-pointer  px-4 py-2 rounded hover:bg-red-200"
            >
              Remove
            </button>
          </td>
        </tr>
      ))}
    </tbody>

  </table>
</div>}
      </div>


    </div>
    
   </div>
  )
}

export default App
