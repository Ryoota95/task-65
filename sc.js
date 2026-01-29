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

let apa_yg_kecek = '';
submitExample.addEventListener("submit", function(){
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

    console.log(`Nama Project ${exampleprojectname.value}`);
    console.log(`project dibuat ${startDate.value}`)
    console.log(`project selesai ${endDate.value}`)
    console.log(` deskripsinya "${description.value}"`)
    console.log(`teknologi yang gigunakan ${apa_yg_kecek}`)
    console.log(`${uploadImage.value}`)

       let dataBaru = {
        nama: exampleprojectname.value,
        mulai: startDate.value,
        selesai: endDate.value,
        deskripsi: description.value,
        teknologi: apa_yg_kecek,
        gambar: uploadImage.value
    };

    console.log(dataBaru);



    let teks ="";

    for(let key in dataBaru){
        teks += dataBaru[key] + "\n";
    }
    document.getElementById("output").innerText = teks;



})

