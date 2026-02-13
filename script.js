function openLetter() {

    const letter = document.getElementById("letter");



    // affiche la lettre

    letter.classList.add("show");



    // lance les cœurs

    rainHearts();



    // après 4s → agrandit la lettre

    setTimeout(() => {

        letter.classList.add("big");

    }, 4000);

}





function rainHearts() {

    const container = document.getElementById("hearts-container");



    for (let i = 0; i < 60; i++) {



        setTimeout(() => {



            const heart = document.createElement("div");

            heart.className = "heart";

            heart.textContent = "💙❤️";



            heart.style.left = Math.random() * 100 + "vw";

            heart.style.fontSize = (15 + Math.random() * 30) + "px";

            heart.style.animationDuration = (2 + Math.random() * 3) + "s";



            container.appendChild(heart);



            setTimeout(() => {

                heart.remove();

            }, 5000);



        }, i * 60);

    }

}