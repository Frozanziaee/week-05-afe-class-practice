function StudentCard({ student }) {

    return (
      <div className="card">
  
        <h3>{student.name}</h3>
  
        <p>{student.track}</p>
  
      </div>
    );
  
  }
  
  export default StudentCard;