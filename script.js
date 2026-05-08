const display = document.getElementById("display");

// Menambahkan angka/operator
function tambahNilai(nilai){

    // Validasi hanya angka dan operator
    const valid = "0123456789+-*/.";

    if(valid.includes(nilai)){
        display.value += nilai;
    }
}

// Menghapus semua
function clearDisplay(){
    display.value = "";
}

// Menghapus satu karakter
function hapusSatu(){
    display.value = display.value.slice(0,-1);
}

// Menghitung hasil
function hitung(){

    // Validasi tidak boleh kosong
    if(display.value == ""){
        alert("Input tidak boleh kosong!");
        return;
    }

    try{
        display.value = eval(display.value);
    }

    catch(error){
        alert("Input tidak valid!");
    }
}

// Dark Mode dan Light Mode
function toggleMode(){
    document.body.classList.toggle("dark");
}