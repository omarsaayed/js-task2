document.querySelectorAll(".btn").forEach(function (maro) {
maro.onclick = function (){
    document.querySelector("#test").style.color = maro.dataset.color
}
})