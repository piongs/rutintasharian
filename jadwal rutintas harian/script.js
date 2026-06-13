// Mengambil elemen-elemen dari DOM
const form = document.getElementById('routine-form');
const timeInput = document.getElementById('time');
const activityInput = document.getElementById('activity');
const idInput = document.getElementById('task-id');
const submitBtn = document.getElementById('submit-btn');
const routineList = document.getElementById('routine-list');

// State untuk menyimpan data rutinitas
let routines = JSON.parse(localStorage.getItem('routines')) || [];

// Fungsi untuk menyimpan data ke Local Storage
function saveToLocalStorage() {
    localStorage.setItem('routines', JSON.stringify(routines));
}

// Fungsi untuk merender daftar rutinitas
function renderRoutines() {
    routineList.innerHTML = ''; // Kosongkan daftar terlebih dahulu

    // Jika kosong, tampilkan pesan
    if (routines.length === 0) {
        routineList.innerHTML = '<div class="empty-state">Belum ada jadwal. Silakan tambahkan rutinitasmu!</div>';
        return;
    }

    // Urutkan jadwal berdasarkan waktu (Ascending)
    routines.sort((a, b) => a.time.localeCompare(b.time));

    // Looping data dan buat elemen HTML
    routines.forEach(routine => {
        const item = document.createElement('div');
        item.classList.add('routine-item');

        item.innerHTML = `
            <div class="task-info">
                <span class="task-time">${routine.time}</span>
                <span class="task-name">${routine.activity}</span>
            </div>
            <div class="task-actions">
                <button class="btn-edit" onclick="editRoutine(${routine.id})"><i class="fa-solid fa-pen"></i></button>
                <button class="btn-delete" onclick="deleteRoutine(${routine.id})"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;

        routineList.appendChild(item);
    });
}

// Event Listener untuk Form Submit (Create & Update)
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const timeValue = timeInput.value;
    const activityValue = activityInput.value;
    const idValue = idInput.value;

    if (idValue) {
        // Mode UPDATE (Edit data yang sudah ada)
        const index = routines.findIndex(r => r.id == idValue);
        if (index !== -1) {
            routines[index].time = timeValue;
            routines[index].activity = activityValue;
        }
        submitBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Tambah';
    } else {
        // Mode CREATE (Tambah data baru)
        const newRoutine = {
            id: Date.now(), // Gunakan timestamp sebagai ID unik
            time: timeValue,
            activity: activityValue
        };
        routines.push(newRoutine);
    }

    // Reset form, simpan ke lokal storage, dan render ulang
    form.reset();
    idInput.value = '';
    saveToLocalStorage();
    renderRoutines();
});

// Fungsi untuk mengedit rutinitas (Set nilai ke form)
function editRoutine(id) {
    const routine = routines.find(r => r.id == id);
    if (routine) {
        timeInput.value = routine.time;
        activityInput.value = routine.activity;
        idInput.value = routine.id;
        submitBtn.innerHTML = '<i class="fa-solid fa-save"></i> Simpan Perubahan';
    }
}

// Fungsi untuk menghapus rutinitas (Delete)
function deleteRoutine(id) {
    if (confirm('Apakah kamu yakin ingin menghapus jadwal ini?')) {
        routines = routines.filter(r => r.id != id);
        
        // Reset form jika yang sedang diedit ternyata dihapus
        if (idInput.value == id) {
            form.reset();
            idInput.value = '';
            submitBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Tambah';
        }

        saveToLocalStorage();
        renderRoutines();
    }
}

// Render data pertama kali saat halaman dimuat
renderRoutines();