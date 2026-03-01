//   function tasodifiyRGB() {
           
//             let r = Math.floor(Math.random() * 256);
//             let g = Math.floor(Math.random() * 256);
//             let b = Math.floor(Math.random() * 256);

          
//             let rgbString = `rgb(${r}, ${g}, ${b})`;

         
//             document.body.style.background = rgbString;

//             document.getElementById("rgb").innerText = "RGB: " + rgbString;
//         }



let ranglar = ["red", "blue", "green", "yellow", "pink", "purple"];

        function tanlaRang() {
            let button = document.querySelector(".btn")
            let randomRang = ranglar[Math.floor(Math.random() * ranglar.length)];
            document.body.style.background = randomRang;
            
        }

addEventListener('click', selectBg)