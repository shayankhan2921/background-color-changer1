// 


function colorchanger(){
    var hexcode = ["0","1","2","3","4","5","6","7","8","9",
                   "A","B","C","D","E","F"];

    var color = "";

    for (var i = 0; i < 6; i++) {
        var index = Math.floor(Math.random() * hexcode.length);
        color = color + hexcode[index];
    }

    console.log("color===", color);

    var A = document.getElementsByClassName("container")[0];
    A.style.backgroundColor = "#" + color;

    var b = document.getElementsByClassName("para")[0];
    b.style.display = "block";
    b.textContent = "#" + color; // show color code in paragraph
    b.style.color = "#" + color;
}
