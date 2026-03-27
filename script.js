
const itemsInput = document.getElementById("itemsInput");
const resultArea = document.getElementById("result");
const spinButton = document.getElementById("spinButton");
const clearHistoryButton = document.getElementById("clearHistoryButton");
const historyList = document.getElementById("historyList");
const emptyHistory = document.getElementById("emptyHistory");
const spinSound = new Audio("SE114.mp3");

spinButton.addEventListener("click", spin);
clearHistoryButton.addEventListener("click", clearHistory);

itemsInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();

        if (!spinButton.disabled) {
            spin();
        }
    }
});

function showMessage(message) {
    resultArea.innerText = message;

    resultArea.classList.remove("flash");
    resultArea.classList.remove("result-win");

    void resultArea.offsetWidth;

    resultArea.classList.add("flash");
    resultArea.classList.add("result-win");
}

function getItems() {
    const input = itemsInput.value.trim();

    if (input === "") {
        return [];
    }

return input
    .split(/[、,]/)
    .map(function (item) {
        return item.trim();
    })
    .filter(function (item) {
        return item !== "";
    });
}

function addHistory(text) {
    const li = document.createElement("li");
    li.innerText = text;
    historyList.prepend(li);
    emptyHistory.style.display = "none";
}

function clearHistory() {
    historyList.innerHTML = "";
    emptyHistory.style.display = "block";
}

function spin() {
    const items = getItems();

    if (items.length === 0) {
        showMessage("候補を入力してね！");
        return;
    }

    if (items.length === 1) {
        showMessage("候補を2つ以上入れてね");
        return;
    }
    //　連打防止
    spinButton.disabled = true;

    spinSound.currentTime = 0;
    spinSound.play();

    let count = 0;

    const timer = setInterval(function () {
        const randomIndex = Math.floor(Math.random() * items.length);
        resultArea.innerText = items[randomIndex];
        count++;

        if (count > 21) {
            clearInterval(timer);

            const finalIndex = Math.floor(Math.random() * items.length);
            const finalResult = items[finalIndex]; 
            
            showMessage("結果：" + finalResult + "🎉");
            addHistory(finalResult);
    //終わったらまた押せるようにする
            spinButton.disabled = false;
        }
    }, 90)
}