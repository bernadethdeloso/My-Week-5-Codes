// 1. Timer Logic
let timerId = null;
function startTimer(seconds) {
    clearInterval(timerId);
    let time = seconds;
    timerId = setInterval(() => {
        time--;
        document.getElementById('display').innerText = `00:${time.toString().padStart(2, '0')}`;
        if (time <= 0) {
            clearInterval(timerId);
            showNotification("Time is up!", "success");
        }
    }, 1000);
}
document.getElementById('startBtn').onclick = () => startTimer(30);
document.getElementById('stopBtn').onclick = () => { clearInterval(timerId); document.getElementById('display').innerText = "00:30"; };

// 2. Loading Logic
document.getElementById('saveBtn').onclick = function() {
    this.classList.add('loading');
    setTimeout(() => {
        this.classList.remove('loading');
        showNotification("Task Saved!", "success");
    }, 1500);
};

// 3. Debounce Logic
function debounce(func, delay) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}
document.getElementById('searchInput').oninput = debounce((e) => {
    document.getElementById('searchResult').innerText = `Searching: ${e.target.value}`;
}, 500);

// 4. Throttle Logic
function throttle(func, limit) {
    let inThrottle;
    return (...args) => {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
let raw = 0, throttled = 0;
document.getElementById('trackArea').onmousemove = () => {
    document.getElementById('rawCount').innerText = ++raw;
};
document.getElementById('trackArea').onmousemove = throttle(() => {
    document.getElementById('throttledCount').innerText = ++throttled;
}, 200);

// 5. NOTIFICATION LOGIC (THE MISSING FUNCTION)
function showNotification(message, type = "info") {
    const area = document.getElementById('notifications');
    const note = document.createElement('div');
    note.className = `notification ${type}`;
    note.innerText = message;
    
    area.appendChild(note);
    
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
        note.classList.add('fade-out');
        setTimeout(() => note.remove(), 400); // Remove from DOM after fade
    }, 3000);
}