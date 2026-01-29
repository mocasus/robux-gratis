document.addEventListener('DOMContentLoaded', () => {
    const usernameInput = document.getElementById('username');
    const robuxOptions = document.querySelectorAll('.robux-option');
    const generateBtn = document.getElementById('generate-btn');
    const step1 = document.getElementById('step-1');
    const simulationStep = document.getElementById('simulation-step');
    const verificationStep = document.getElementById('verification-step');
    const statusText = document.getElementById('status-text');
    const consoleLogs = document.getElementById('console-logs');
    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    const targetUser = document.getElementById('target-user');

    let selectedAmount = null;

    // Handle Robux selection
    robuxOptions.forEach(option => {
        option.addEventListener('click', () => {
            robuxOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            selectedAmount = option.getAttribute('data-amount');
            validateForm();
        });
    });

    // Handle username input
    usernameInput.addEventListener('input', validateForm);

    function validateForm() {
        if (usernameInput.value.trim().length >= 3 && selectedAmount) {
            generateBtn.disabled = false;
        } else {
            generateBtn.disabled = true;
        }
    }

    // Start Simulation
    generateBtn.addEventListener('click', () => {
        const username = usernameInput.value.trim();
        targetUser.textContent = username;

        step1.classList.add('id-hidden');
        simulationStep.classList.remove('id-hidden');

        runSimulation(username, selectedAmount);
    });

    async function runSimulation(username, amount) {
        const logs = [
            { text: `Menghubungkan ke server Roblox...`, delay: 1000, progress: 10, status: 'Menghubungkan...' },
            { text: `Mencari username: ${username}...`, delay: 1500, progress: 25, status: 'Mencari User...' },
            { text: `User ditemukan! ID: ${Math.floor(Math.random() * 900000000) + 100000000}`, delay: 800, progress: 35, status: 'User Ditemukan', type: 'success' },
            { text: `Menginisialisasi transfer ${amount} Robux...`, delay: 1200, progress: 50, status: 'Menyiapkan Transfer...' },
            { text: `Menghubungkan ke Database SQL...`, delay: 1000, progress: 60, status: 'Enkripsi Data...' },
            { text: `Mengenkripsi paket data...`, delay: 1500, progress: 75, status: 'Mengirim Paket...' },
            { text: `Menunggu konfirmasi dari server...`, delay: 2000, progress: 85, status: 'Verifikasi Paket...' },
            { text: `Hampir selesai... membersihkan cache...`, delay: 1500, progress: 95, status: 'Pembersihan...' },
            { text: `Verifikasi Manusia Diperlukan!`, delay: 1000, progress: 100, status: 'Verifikasi Diperlukan', type: 'warn' }
        ];

        for (const log of logs) {
            await sleep(log.delay);
            addLog(log.text, log.type);
            updateProgress(log.progress, log.status);
        }

        await sleep(1000);
        showVerification();
    }

    function addLog(text, type = 'info') {
        const div = document.createElement('div');
        div.className = `log-entry ${type}`;
        div.textContent = `> ${text}`;
        consoleLogs.appendChild(div);

        // Auto scroll to bottom
        const consoleBox = document.querySelector('.console-box');
        consoleBox.scrollTop = consoleBox.scrollHeight;
    }

    function updateProgress(percent, status) {
        progressFill.style.width = `${percent}%`;
        progressPercent.textContent = `${percent}%`;
        statusText.textContent = status;
    }

    function showVerification() {
        simulationStep.classList.add('id-hidden');
        verificationStep.classList.remove('id-hidden');
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Handle Verify Button (Simulation of completion)
    document.getElementById('verify-btn').addEventListener('click', () => {
        alert('Anda akan diarahkan ke halaman verifikasi. Selesaikan satu penawaran untuk menerima Robux Anda!');
        // In a real scam/prank site, this would lead to an offer wall.
        // For this simulation, we'll just show an alert.
    });
});
