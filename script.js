function saveNote(){

  let title = document.getElementById("title").value;
  let note = document.getElementById("note").value;

  let notesDiv = document.getElementById("notes");

  notesDiv.innerHTML += `
    <div class="note-card">
      <h3>${title}</h3>
      <p>${note}</p>
    </div>
  `;

  document.getElementById("title").value = "";
  document.getElementById("note").value = "";
}
