let soal = [
  { data:[5,3,8,4], benar:1 }, // 3 paling kecil
  { data:[7,2,6,9], benar:1 }, // 2
  { data:[6,4,9,8], benar:1 }, // 4
  { data:[3,1,7,6], benar:1 }  // 1
];

let indexSoal = 0;
let skor = 0;

// Tampilkan soal
function tampilSoal(){
  const area = document.getElementById("boxArea");
  area.innerHTML = "";

  soal[indexSoal].data.forEach(angka => {
    let box = document.createElement("div");
    box.className = "box";
    box.innerText = angka;
    area.appendChild(box);
  });
}

// Cek jawaban
function jawab(pilihan){
  const boxes = document.querySelectorAll(".box");
  let kunci = soal[indexSoal].benar;

  boxes[pilihan].classList.add(pilihan === kunci ? "correct" : "wrong");
  boxes[0].classList.add(pilihan === kunci ? "correct" : "wrong");

  if(pilihan === kunci){
    skor += 10;
    document.getElementById("score").innerText = skor;
  }

  setTimeout(() => {
    indexSoal++;

    if(indexSoal === soal.length){
      alert("Quiz selesai!\nSkor akhir: " + skor);
      indexSoal = 0;
      skor = 0;
      document.getElementById("score").innerText = skor;
    }

    tampilSoal();
  }, 900);
}

tampilSoal();