import './App.css'
import Header from "./Header";
import Student from "./Student";
import Footer from "./Footer";
import Button from "./Button";

function App() {
  const handleAdd = () => alert("Added!");
  const handleRemove = () => alert("Removed!");
return (
<>
<Header />
<ul>
<Student id= {202356} name="Juan Dela Cruz" course="BSIT-3A" />
<Student id= {202433} name="Maria Santos" course="BSCS-2B" />
<Student id= {202511} name="Kristina Reyes" course="BSCE-1C" />
<Student id= {202387} name="Kenneth Kim" course="BSIT-3C" />
<Student id= {202425} name="Diego Gabriel" course="BSIT-2A" />
</ul>

<Button label="Add Student" onClick={handleAdd} />
<Button label="Remove Student" onClick={handleRemove} />
<Footer />
</>
);
}

export default App
