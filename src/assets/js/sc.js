let submitExample = document.querySelector("#submitExample");
let exampleprojectname = document.querySelector("#exampleprojectname");
let startDate = document.querySelector("#startDate");
let endDate = document.querySelector("#endDate");
let description = document.querySelector("#description");
let nodejs = document.querySelector("#nodejs");
let nextjs = document.querySelector("#nextJs");
let reactJs = document.querySelector("#reactJs");
let typeScript = document.querySelector("#typeScript");
let uploadImage = document.querySelector("#uploadImage");
let searchInput = document.querySelector("#searchInput");


function tampilkanData(keyword = "") {
  const projectList = document.getElementById("projectList");
  projectList.innerHTML = "";

  const data = JSON.parse(localStorage.getItem("projects")) || [];

  
  const filteredData = data.filter(item =>
    item.nama.toLowerCase().includes(keyword.toLowerCase())
  );

  
    projectList.innerHTML = filteredData.map((item, index) => {
      return `
      
     <div class="col-md-4 col-sm-6"> 
      <div class="card" style="width: 13rem;">
         <img src="${item.gambar}" class="card-img-top" alt="">
      <div class="card-body">
        <h3>${item.nama}</h3>
        <p><b>Mulai:</b> ${item.mulai}</p>
        <p><b>Selesai:</b> ${item.selesai}</p>
        <p><b>Teknologi:</b> ${item.teknologi}</p>
        <a href="detail.html?id=${index}" style="color: blue; font-size: 20px; margin-right: 20px;">Lihat Project</a>
        <hr>
      </div>
      </div>
      </div>
    `;
    }).join("");
}

tampilkanData();


submitExample.addEventListener("submit", function(e){
    e.preventDefault();

    let apa_yg_kecek = '';

    if(nodejs.checked){
        apa_yg_kecek  += ' nodejs ,'
    }

    if(nextjs.checked){
        apa_yg_kecek  += ' Next JS ,'
    }

    if(reactJs.checked){
        apa_yg_kecek  += ' React JS ,'
    }
    if(typeScript.checked){
        apa_yg_kecek += 'typescript'
    }

       let dataBaru = {
        nama: exampleprojectname.value,
        mulai: startDate.value,
        selesai: endDate.value,
        deskripsi: description.value,
        teknologi: apa_yg_kecek,
        gambar: uploadImage.value
    };

     let datalama = JSON.parse(localStorage.getItem("projects")) || [];

       datalama.push(dataBaru)

     localStorage.setItem("projects", JSON.stringify(datalama));
     
      tampilkanData();


})

 searchInput.addEventListener("input", function () {
  tampilkanData(this.value);
});
searchInput.value = "";
tampilkanData();



