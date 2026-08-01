function upDate(previewPic) {
    console.log("Focus/Hover:", previewPic.alt);

    const imageDiv = document.getElementById("image");

    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    const imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Di chuột qua hình ảnh bên dưới để hiển thị tại đây.";
}

// Hàm chạy khi trang web tải xong
function addTabFocus() {
    console.log("Trang web đã tải xong");

    const images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {
        console.log("Đang thêm tabindex cho ảnh", i + 1);

        images[i].setAttribute("tabindex", "0");
    }
}