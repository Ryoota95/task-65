let index = new URLSearchParams(window.location.search).get("id");

let data = JSON.parse(localStorage.getItem("projects")) || [];
let project = data[index];

document.querySelector("#detailproject").innerHTML = `
<head>

      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
    </head>
 <body>   
    <div class="container mt-5">
   <h1 id="projectTitle" class="project-title">${project.nama}</h1>
  <div class="row g-4">


<div class="col-lg-7">
  <img id="projectImage"src="${project.gambar}" class="img-fluid rounded shadow" style="width: 100%; height: 350px; object-fit: cover"/>
</div>


<div class="col-lg-5">
  <h4 class="fw-bold mb-3">Duration</h4>
  <p id="projectDate" class="mb-1">
  <i class="fa-regular fa-calendar-days me-2"></i><strong>Start Date</strong> ${project.mulai}</p><p id="projectDuration">
  <i class="fa-solid fa-hourglass-half me-2"></i><strong>End Date</strong> ${project.selesai}</p>
  <h4 class="fw-bold mt-4 mb-3">Technologies</h4>
  <div id="techList" class="tech-list">${project.teknologi}</div>
</div>
</div>
  <div class="mt-5">
    <h3 class="fw-bold">Description</h3>
    <p id="projectDescription" class="project-description"> ${project.deskripsi}</p>
    </div>
</div>
 </body>`
