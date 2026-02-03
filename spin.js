document.addEventListener('DOMContentLoaded', () => {
    const wheelModal = document.getElementById('spinModal');
    const wheel = document.getElementById('spinWheel');
    const spinBtn = document.getElementById('spinBtn');
    const closeBtn = document.getElementById('closeSpinBtn');
    const resultBox = document.getElementById('spinResult');

    let canSpin = true;
    let currentRotation = 0;

    // Check if already used
    const savedCode = localStorage.getItem('banan_promo_code');
    if (savedCode) {
        canSpin = false;
        if (spinBtn) {
            spinBtn.textContent = 'لقد استخدمت محاولتك';
            spinBtn.disabled = true;
        }
    }

    // Global Open Function
    window.openSpinWheel = function () {
        if (wheelModal) {
            wheelModal.removeAttribute('aria-hidden');
            wheelModal.style.display = 'flex';

            // If already used, show code immediately
            const oldCode = localStorage.getItem('banan_promo_code');
            const oldPrize = localStorage.getItem('banan_discount');
            if (oldCode) {
                resultBox.innerHTML = `
                    <div style="background:rgba(255,255,255,0.1); padding:15px; border-radius:8px; margin-top:10px;">
                        <p style="margin:0 0 5px 0; font-size:0.9rem; color:#ccc">معاك كود خصم ${oldPrize}</p>
                        <div class="coupon-box" onclick="copyCoupon('${oldCode}')" style="background:#fbbf24; color:black; font-weight:bold; padding:8px 15px; border-radius:5px; cursor:pointer; display:inline-block;">
                            ${oldCode} 📋
                        </div>
                    </div>
                `;
            } else {
                resultBox.textContent = '';
            }
        }
    };

    function closeModal() {
        if (wheelModal) {
            wheelModal.setAttribute('aria-hidden', 'true');
            setTimeout(() => {
                if (wheelModal.getAttribute('aria-hidden') === 'true') {
                    wheelModal.style.display = 'none';
                }
            }, 300);
        }
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    // Copy Function
    window.copyCoupon = function (code) {
        navigator.clipboard.writeText(code).then(() => {
            alert('تم نسخ الكود: ' + code);
        });
    }

    // Spin Logic
    function startSpin() {
        // Double check usage
        if (localStorage.getItem('banan_promo_code')) return;

        if (!canSpin) return;
        canSpin = false;
        if (spinBtn) spinBtn.disabled = true;
        resultBox.textContent = '...جاري التشغيل...';

        const randomDeg = Math.floor(Math.random() * 360);
        const spins = 1800;
        const newRotation = currentRotation + spins + randomDeg;

        wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
        wheel.style.transform = `rotate(${newRotation}deg)`;
        currentRotation = newRotation;

        setTimeout(() => {
            const actualDeg = newRotation % 360;
            const winningAngle = (360 - (actualDeg % 360)) % 360;

            // Determine Prize
            // Determine Prize (8 Segments)
            // 0-45 (White) -> 50%
            // 45-90 (Black) -> 10%
            // 90-135 (White) -> 40%
            // 135-180 (Black) -> 20%
            // 180-225 (White) -> 30%
            // 225-270 (Black) -> 10%
            // 270-315 (White) -> 25%
            // 315-360 (Black) -> 15%

            let prize = "10%";
            if (winningAngle < 45) prize = "50%";
            else if (winningAngle < 90) prize = "10%";
            else if (winningAngle < 135) prize = "40%";
            else if (winningAngle < 180) prize = "20%";
            else if (winningAngle < 225) prize = "30%";
            else if (winningAngle < 270) prize = "10%";
            else if (winningAngle < 315) prize = "25%";
            else prize = "15%";

            if (prize === "Try Again") {
                resultBox.innerHTML = "حظك وحش.. جرب تاني (محاولة أخيرة)";
                canSpin = true;
                spinBtn.disabled = false;
                return;
            }

            // Generate BA Code
            const randNum = Math.floor(Math.random() * 9000) + 1000; // 1000-9999
            const code = `BA${randNum}`;

            // Save
            localStorage.setItem('banan_promo_code', code);
            localStorage.setItem('banan_discount', prize);

            // Render Result
            resultBox.innerHTML = `
                <div style="animation: popIn 0.5s ease;">
                    <p style="margin:0; font-size:1.1rem;">مبروك! كسبت خصم <span style="color:#fbbf24">${prize}</span></p>
                    <div style="background:rgba(255,255,255,0.1); padding:10px; border-radius:8px; margin-top:10px;">
                        <p style="font-size:0.8rem; margin-bottom:5px; color:#aaa;">انسخ الكود:</p>
                        <div class="coupon-box" onclick="copyCoupon('${code}')" style="background:#fbbf24; color:black; font-weight:bold; font-size:1.5rem; padding:10px 20px; border-radius:5px; cursor:pointer; display:inline-block; border: 2px dashed #000;">
                            ${code} ✂️
                        </div>
                    </div>
                </div>
            `;

            spinBtn.textContent = 'تم استخدام المحاولة';

        }, 4000);
    }

    if (spinBtn) spinBtn.addEventListener('click', startSpin);
    if (wheel) wheel.addEventListener('click', startSpin);
});
