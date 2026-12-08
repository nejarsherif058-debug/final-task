// زرار رسالة الترحيب
var welcomeBtn = document.getElementById("welcomeBtn");
var welcomeMsg = document.getElementById("welcomeMsg");

welcomeBtn.onclick = function () {
    welcomeMsg.innerHTML = "أهلا بيك في صفحتي عن الذكاء الاصطناعي للمطورين، أتمنى تستفيد منها";
};

// زرار تغيير لون الخلفيه
var colorBtn = document.getElementById("colorBtn");
var colors = ["#eef3f7", "#fdf6e3", "#e8f5e9", "#f3e5f5"];
var i = 0;

colorBtn.onclick = function () {
    i++;
    if (i == colors.length) {
        i = 0;
    }
    document.body.style.backgroundColor = colors[i];
};

// زرار اظهار و اخفاء المراجع
var refBtn = document.getElementById("refBtn");
var refs = document.getElementById("refs");

refBtn.onclick = function () {
    if (refs.style.display == "none") {
        refs.style.display = "block";
        refBtn.innerHTML = "اخفاء المراجع";
    } else {
        refs.style.display = "none";
        refBtn.innerHTML = "اظهار المراجع";
    }
};
