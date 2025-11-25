function simpan() {
  fetch("/simpan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      namaFile: document.getElementById("namaFile").value,
      isi: document.getElementById("textArea").value,
    })
  });
}

function bukaFile() {
  fetch("/files")
    .then((res) => res.json())
    .then((files) => {
    //   let html = "";
      files.forEach( f => {
        let noteBaru = document.createElement("div");
        noteBaru.classList.add("note");
        noteBaru.innerHTML = `
            <div id="aksi">
                <span id="buka" onClick="buka()">Buka</span>
                <div></div>
                <span id="save" onClick="simpan()">Save</span>
                <div></div>
                <span id="hapus" class="hapus">Clear</span>
            </div>
            <span class="close">x</span>
            <span id="judul">Judul :</span>
            <input type="text" id="namaFile" value="${f.judul}" placeholder="note saya...">
            <textarea id="textArea" class="isiNote" cols="30" rows="10"
            placeholder="Tulis note...">${f.isi}</textarea>`;
        noteBaru.style.borderColor = warna.value;
        list.appendChild(noteBaru);
      });
    //   document.getElementById("list").innerHTML = html;
    });
}
bukaFile();

let warna = document.getElementById("warna");
let btnBuat = document.getElementById("buatBtn");
let list = document.getElementById("list");

btnBuat.onclick = () => {
  let noteBaru = document.createElement("div");
  noteBaru.classList.add("note");
  noteBaru.innerHTML = `
    <div id="aksi">
        <span id="buka" onClick="buka()">Buka</span>
        <div></div>
        <span id="save" onClick="simpan()">Save</span>
        <div></div>
        <span id="hapus" class="hapus">Clear</span>
    </div>
    <span class="close">x</span>
    <span id="judul">Judul :</span>
    <input type="text" id="namaFile" placeholder="note saya...">
    <textarea id="textArea" class="isiNote" cols="30" rows="10"
    placeholder="Tulis note...">`;
  noteBaru.style.borderColor = warna.value;
  list.appendChild(noteBaru);
};
document.addEventListener("click", (kondisi) => {
  if (kondisi.target.classList.contains("close")) {
    kondisi.target.parentNode.remove();
  }
});
document.addEventListener('click', function(e) {
    if (e.target.classList.contains("hapus")) {
        const note = e.target.closest(".note");
        const isiNote = note.querySelector(".isiNote");
        isiNote.value = "";
    }
});

let cursor = {
  x: null,
  y: null,
};
let note = {
  dom: null,
  x: null,
  y: null,
};
document.addEventListener("mousedown", (kondisi) => {
  if (kondisi.target.classList.contains("note")) {
    cursor = {
      x: kondisi.clientX,
      y: kondisi.clientY,
    };
    note = {
      dom: kondisi.target,
      x: kondisi.target.getBoundingClientRect().left,
      y: kondisi.target.getBoundingClientRect().top,
    };
    console.table(cursor);
  }
});
document.addEventListener("mousemove", (kondisi) => {
  if (note.dom == null) return;
  let cursorSekarang = {
    x: kondisi.clientX,
    y: kondisi.clientY,
  };
  let jarak = {
    x: cursorSekarang.x - cursor.x,
    y: cursorSekarang.y - cursor.y,
  };
  note.dom.style.left = note.x + jarak.x + "px";
  note.dom.style.top = note.y + jarak.y + "px";
  note.dom.style.cursor = "grab";
});
document.addEventListener("mouseup", () => {
  if (note.dom == null) return;
  note.dom.style.cursor = "auto";
  note.dom = null;
});

// const save = document.getElementById("save");
// const clear = document.getElementById("hapus");

// function clearIni(btn){
//     const isiNote = btn.parentElement.querySelector('.textArea');
//     isiNote.value = null;
// }
