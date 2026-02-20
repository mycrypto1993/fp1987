// 🚀 Page eka load unama run wena function eka
document.addEventListener("DOMContentLoaded", function(){

    // 💰 Balance value eka
    let balance = 12450;

    // 📈 Win rate
    let winRate = 68;

    // 📅 Monthly profit
    let profit = 1250;

    // ⚠ Risk percentage
    let risk = 2;

    // 🖥 HTML element tika select karanawa
    document.getElementById("balance").innerText = "$" + balance;
    document.getElementById("winrate").innerText = winRate + "%";
    document.getElementById("profit").innerText = "+$" + profit;
    document.getElementById("risk").innerText = risk + "%";

});