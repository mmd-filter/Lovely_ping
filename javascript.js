function showResult() {
    // 自定义结果列表
    const resultList = [
        "你是一只可爱的小猪猪! 🐷",
        "你是一只贪吃的小猪猪! 🍚",
        "你是一只慵懒的小猪猪! 😴",
        "你是一只聪明的小猪猪! 🧠"
    ];
    // 随机选一个结果
    const randomResult = resultList[Math.floor(Math.random() * resultList.length)];
    result.textContent = randomResult;
    localStorage.setItem('pigTestResult', randomResult); // 保存随机结果
}

result.textContent = randomResult;
result.classList.add('show'); // 触发动画

const requiredPressTime = 1000; // 1秒触发结果
