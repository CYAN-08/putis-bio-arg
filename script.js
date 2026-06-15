// 简单的登录验证 (前端演示用，真防君子不防小人)
function handleLogin(e) {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const msg = document.getElementById('errorMsg');

    // 密码可以是 "PROMETHEUS" 或者 "JED1999"
    if ((user === 'ADMIN' || user === 'JED') && (pass === 'PROMETHEUS' || pass === 'JED1999')) {
        window.location.href = 'dashboard.html';
    } else {
        msg.innerText = "❌ 验证失败。安保已记录此次尝试。";
        document.body.style.filter = "hue-rotate(90deg)"; // 小故障效果
        setTimeout(() => document.body.style.filter = "none", 200);
    }
    return false;
}

// Dashboard 页面的隐藏逻辑
if (window.location.pathname.includes('dashboard')) {
    // 1. 鼠标悬停特定区域显示隐藏文字
    const glitchZone = document.getElementById('glitchZone');
    if(glitchZone) {
        document.addEventListener('mousemove', (e) => {
            if (e.clientY > window.innerHeight * 0.8) {
                glitchZone.style.display = 'block';
            } else {
                glitchZone.style.display = 'none';
            }
        });
    }

    // 2. 控制台彩蛋
    console.log("%c⚠️ 警告：检测到未授权访问", "color: red; font-size: 20px;");
    console.log("%c实验体 J-113 最后已知位置：你身后。", "color: white; font-size: 14px;");
}