const form = document.getElementById("registrationForm");
const inputNama = document.getElementById("name");
const inputEmail = document.getElementById("email");
const inputSesi = document.getElementById("session");
const inputPesan = document.getElementById("message");
const notifikasi = document.getElementById("notification");
const charCount = document.getElementById("charCount");
const previewNama = document.getElementById("previewName");
const previewEmail = document.getElementById("previewEmail");
const previewSesi = document.getElementById("previewSession");

const errorElements = {
    nama: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    sesi: document.getElementById("sessionError")
};

function showNotification(message, type) {
    notifikasi.textContent = message;
    notifikasi.className = "notification " + type;
    notifikasi.hidden = false;
}

function hideNotification() {
    notifikasi.hidden = true;
    notifikasi.textContent = "";
    notifikasi.className = "notification";
}

function validateName() {
    const name = inputNama.value.trim();
    if (!name) {
        return "Nama wajib diisi.";
    }
    if (!/^[\p{L}\s'-]+$/u.test(name)) {
        return "Nama hanya boleh berisi huruf.";
    }
    return "";
}

function validateEmail() {
    const email = inputEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        return "Email wajib diisi.";
    }
    if (!emailPattern.test(email)) {
        return "Format email tidak valid.";
    }
    return "";
}

function validateSession() {
    if (!inputSesi.value) {
        return "Silakan pilih sesi workshop.";
    }
    return "";
}

function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
}

function validateForm() {
    const nameError = validateName();
    const emailError = validateEmail();
    const sessionError = validateSession();
    showError(inputNama, errorElements.nama, nameError);
    showError(inputEmail, errorElements.email, emailError);
    showError(inputSesi, errorElements.sesi, sessionError);
    return !nameError && !emailError && !sessionError;
}

function updateSummary() {
    previewNama.textContent = inputNama.value.trim() || "-";
    previewEmail.textContent = inputEmail.value.trim() || "-";
    previewSesi.textContent = inputSesi.value || "-";
}

function updateCharacterCount() {
    charCount.textContent = inputPesan.value.length + "/" + inputPesan.maxLength;
}

function validateField(input, errorElement, validator) {
    showError(input, errorElement, validator());
}

inputNama.addEventListener("input", function () {
    validateField(inputNama, errorElements.nama, validateName);
    updateSummary();
    hideNotification();
});

inputEmail.addEventListener("input", function () {
    validateField(inputEmail, errorElements.email, validateEmail);
    updateSummary();
    hideNotification();
});

inputSesi.addEventListener("change", function () {
    validateField(inputSesi, errorElements.sesi, validateSession);
    updateSummary();
    hideNotification();
});

inputPesan.addEventListener("input", function () {
    updateCharacterCount();
    hideNotification();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    hideNotification();
    if (!validateForm()) {
        showNotification("Mohon periksa kembali data yang belum valid.", "error-message");
        const firstInvalidField = form.querySelector(".invalid");
        firstInvalidField?.focus();
        return;
    }
    const participantName = inputNama.value.trim();
    showNotification("Pendaftaran berhasil disiapkan! Terima kasih, " + participantName + ".", "success-message");
    console.log("Data pendaftaran:", {
        nama: participantName,
        email: inputEmail.value.trim(),
        sesi: inputSesi.value,
        pesan: inputPesan.value.trim()
    });
});

form.addEventListener("reset", function () {
    requestAnimationFrame(function () {
        Object.values(errorElements).forEach(function (element) {
            element.textContent = "";
        });
        form.querySelectorAll(".invalid").forEach(function (element) {
            element.classList.remove("invalid");
            element.setAttribute("aria-invalid", "false");
        });
        updateSummary();
        updateCharacterCount();
        hideNotification();
    });
});

function initializeApp() {
    updateSummary();
    updateCharacterCount();
    console.log("Workshop Registration initialized.");
}

initializeApp();
