// LOAD DOCUMENTS
function loadDepartment(dept) {

  const list = document.getElementById("documentList");

  list.innerHTML = "";

  const filtered = documents.filter(
    doc => doc.department === dept
  );

  if (filtered.length === 0) {
    list.innerHTML = "<p>No documents uploaded yet.</p>";
    return;
  }

  filtered.forEach((doc, index) => {
   list.innerHTML += `
  <div class="card">

    <h3>${doc.title}</h3>

    <p><strong>Teacher:</strong> ${doc.teacher}</p>

    <p><strong>File:</strong> ${doc.fileName}</p>

    <a href="${doc.fileURL}" download>
      <button>Download</button>
    </a>

    <br><br>

    <button onclick="deleteDocument(${index})">
      Delete
    </button>

  </div>
`;
    
  });
}



// UPLOAD DOCUMENT
function uploadDocument(event) {

  event.preventDefault();

  const subject =
    document.getElementById("subject").value;

  const teacher =
    document.getElementById("teacher").value;

  const department =
    document.getElementById("department").value;

  const fileInput =
    document.getElementById("documentFile");

  const file = fileInput.files[0];

  if (!file) {

    alert("Please select a document.");

    return;
  }


  // CREATE FILE URL
  const fileURL = URL.createObjectURL(file);


  // NEW DOCUMENT OBJECT
  const newDoc = {

    title: subject,

    teacher: teacher,

    department: department,

    fileName: file.name,

    fileURL: fileURL
  };


  // ADD TO ARRAY
  documents.push(newDoc);


  // SAVE TO LOCAL STORAGE
  localStorage.setItem(
    "documents",
    JSON.stringify(documents)
  );


  // SUCCESS MESSAGE
  alert("✅ Document Uploaded Successfully!");


  // RESET FORM
  event.target.reset();
}
function deleteDocument(index) {

  documents.splice(index, 1);

  localStorage.setItem(
    "documents",
    JSON.stringify(documents)
  );

  location.reload();
}