let documents = JSON.parse(localStorage.getItem("documents")) || [

  {
    title: "DBMS Notes",
    teacher: "Dr. Sharma",
    department: "cse",
    fileName: "dbms.pdf",
    fileURL: "#"
  },

  {
    title: "Python Lab Manual",
    teacher: "Mrs. Priya",
    department: "cse",
    fileName: "python-lab.pdf",
    fileURL: "#"
  }

];