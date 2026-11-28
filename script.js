/* ========================================================
   SCRIPT - XỬ LÝ HIỆU ỨNG & ĐẾM NGƯỢC THỜI GIAN
   ======================================================== */

// CẤU HÌNH THỜI GIAN LỄ TỐT NGHIỆP CỦA BẠN (Năm, Tháng-1, Ngày, Giờ, Phút)
// Lưu ý: Tháng trong JavaScript bắt đầu từ 0 (0 = Tháng 1, 11 = Tháng 12)
// Cập nhật theo thông tin: 09:30 AM ngày 04/12/2026
const GRADUATION_DATE = new Date(2026, 11, 4, 9, 30, 0);

// 1. Đồng hồ đếm ngược (Countdown)
function updateCountdown() {
    const now = new Date().getTime();
    const target = GRADUATION_DATE.getTime();
    const distance = target - now;

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (distance < 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// 2. Hiệu ứng pháo hoa giấy (Confetti)
function triggerConfetti() {
    if (typeof confetti !== 'function') return;

    // Bắn từ 2 bên cánh
    const count = 200;
    const defaults = {
        origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }

    fire(0.25, {
        spread: 26,
        startVelocity: 55,
        colors: ['#c59b27', '#ffffff', '#102144']
    });
    fire(0.2, {
        spread: 60,
        colors: ['#ecd38f', '#ff7675', '#74b9ff']
    });
    fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
    });
    fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2
    });
    fire(0.1, {
        spread: 120,
        startVelocity: 45,
    });
}

// Bấm nút chúc mừng
const confettiBtn = document.getElementById('confettiBtn');
if (confettiBtn) {
    confettiBtn.addEventListener('click', () => {
        triggerConfetti();
    });
}

// Bắn pháo hoa chào đón khi vừa vào trang
window.addEventListener('load', () => {
    setTimeout(() => {
        triggerConfetti();
    }, 600);
});


