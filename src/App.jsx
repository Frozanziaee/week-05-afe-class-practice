import { useState, useEffect } from "react";
import { fetchStudents } from "./data/students";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import Loading from "./components/Loading";

function App() {
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [count, setCount] = useState(0);
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // set title on mount (pramete1, parameter2)
  useEffect(() => {
     document.title = "Afghan Geeks Student Explorer";
  }, []);

  // timer starts/stops based on isRunning
  useEffect(() => {
    if (!isRunning) return;
  
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  
    return () => {
      clearInterval(interval);
    };
  }, [isRunning]);

  // demo effect runs once after mount
  useEffect(() => {
    console.log("Effect running...");
  
    setCount((prev) => prev + 1);
  }, [] )

  // fetch students on mount
  useEffect(() => {
    async function loadStudents() {
      const data =
        await fetchStudents();

      setStudents(data);
      
      setIsLoading(false);
    }

    loadStudents();
  
  }, []);

  // filter students based on search input
  const filteredStudents =
    students.filter((student) => {

      return student.name
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        );

    });

  // show loading screen while data is being fetched
  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="container">

      <h1>
        Afghan Geeks Student Explorer
      </h1>

      {welcomeMessage && (
        <p>{welcomeMessage}</p>
      )}

      <p>Seconds {seconds}s</p>

      <button onClick={() => setIsRunning(false)}>Stop</button>
      <button onClick={() => setIsRunning(true)}>Start</button>


      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <p>
        Total Students:
        {filteredStudents.length}
      </p>

      <StudentList
        students={filteredStudents}
       />

    </div>
  );
}

export default App;