import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {

  const [students, setStudents] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [updateMode,setUpdateMode]=useState(false);
  const [selectId,setSelectedId]=useState(null);
 
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  }, [students]);


const addStudent = () => {
  axios.post("http://localhost:8080/api/students", {
    studentName,
    email,
    phone,
    course,
    age,
    address
  })
  .then((res) => {
    console.log(res);
    setStudentName("");
    setEmail("");
    setPhone("");
    setCourse("");
    setAge("");
    setAddress("");
     alert("Student added successfully");
  })
  .catch((err) => {
    console.log(err);
    alert("Error adding student");
  });
}

const deleteStudent = (id) => {
  axios.delete(`http://localhost:8080/api/students/${id}`)
  .then((res) => {
    console.log(res);
    alert("Student deleted successfully");
  }).catch((err) => {
    console.log(err);
    alert("Error deleting student");
  })
}

const updateBtn=(id)=>{
 setUpdateMode(true);
 let currentStudent = students.find((student)=>student.id===id);
 setStudentName(currentStudent.studentName);
 setEmail(currentStudent.email);
 setPhone(currentStudent.phone);
 setAddress(currentStudent.address);
 setAge(currentStudent.age);
 setCourse(currentStudent.course);
 setSelectedId(currentStudent.id);

}

const updateStudent = () => {
  axios.put(`http://localhost:8080/api/students/${selectId}`, {
    studentName,
    email,
    phone,
    course,
    age,
    address
  })
  .then((res) => {
    console.log(res);
    setUpdateMode(false);
    setSelectedId(null);
    setStudentName("");
    setEmail("");
    setPhone("");
    setCourse("");
    setAge("");
    setAddress("");
     alert("Student updated successfully");
  })
  .catch((err) => {
    console.log(err);
    alert("Error updating student");
  });
}
  
    return (
    <>
      <h1 className='text-dark text-center'>Student Application</h1>
<form>
  
    <legend>Student Application</legend>
    <div class="mb-3">
      <label for="disabledTextInput" class="form-label">Student Name</label>
      <input type="text" id="disabledTextInput" class="form-control" placeholder="input" value={studentName} onChange={(e) => setStudentName(e.target.value)}/>
    </div>
     <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={email} onChange={(e) => setEmail(e.target.value)}/>
   
  </div>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Phone</label>
    <input type="tel" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={phone} onChange={(e) => setPhone(e.target.value)}/>
   
  </div>
    <div class="mb-3">
      <label for="disabledSelect" class="form-label">Course</label>
      <select id="disabledSelect" class="form-select" value={course} onChange={(e) => setCourse(e.target.value)}>
        <option>BA</option>
        <option>MSC</option>
        <option>BCOM</option>
        <option>BCS</option>
      </select>
    </div>
    <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Age</label>
    <input type="number" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={age} onChange={(e) => setAge(e.target.value)}/>
   
  </div>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Address</label>
    <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={address} onChange={(e) => setAddress(e.target.value)}/>
   
  </div>
  {updateMode?(<button type="button" className="btn btn-warning" onClick={updateStudent}> edit Update Student </button>):
    (<button type="submit" class="btn btn-primary" onClick={addStudent}>Add student</button>)}

</form>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Age</th>
            <th>Address</th>

          </tr>
        </thead>

        <tbody>
          
          {students.map((student, index) => (
            <tr key={index}>
              <th scope="row">{index+1}</th>
              <td>{student.studentName}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>{student.course}</td>
              <td>{student.age}</td>
              <td>{student.address}</td>
              <td><button className="btn btn-danger" onClick={() => deleteStudent(student.id)}>Delete</button></td>
              <td><button className="btn btn-warning" onClick={() => updateBtn(student.id)}>Update</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App;