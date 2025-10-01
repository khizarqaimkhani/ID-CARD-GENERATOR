 function submit() {
            var file = document.getElementById("file");
            console.log(file);
            var image = document.getElementById("image");
            console.log(image);
            image.src = URL.createObjectURL(file.files[0]);
            console.log(image.src);
            image.style.display = "none";

            document.getElementById("cardName").textContent = document.getElementById("name").value || "-";
            document.getElementById("cardFatherName").textContent = document.getElementById("fatherName").value || "-";
            document.getElementById("cardCnic").textContent = document.getElementById("cnic").value || "-";
            
            document.getElementById("cardImage").src = image.src;
            
            document.getElementById("idCard").style.display = "block";
        }