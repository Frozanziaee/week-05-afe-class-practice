const students = [
    {
      id: 1,
      name: "Fatima Ahmadi",
      track: "Frontend",
    },
    {
      id: 2,
      name: "Sara Karimi",
      track: "Frontend",
    },
    {
      id: 3,
      name: "Layla Mohammadi",
      track: "UI/UX",
    },
    {
      id: 4,
      name: "Zainab Sultani",
      track: "Frontend",
    },
    {
      id: 5,
      name: "Rahela Ahmadzai",
      track: "Backend",
    },
    {
        id: 6,
        name: "Hamisha Noori",
        track: "Frontend",
      },
  ];
  
  export async function fetchStudents() {
  
    await new Promise((resolve) => {
      setTimeout(resolve, 2000);
    });
  
    return students;
  
  }