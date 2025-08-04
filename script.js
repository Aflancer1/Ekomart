document.addEventListener("DOMContentLoaded", (e) => {
    products.forEach(product => {
        let card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML = `
                <a style="text-decoration: none;" href="./singlepage.html?id=${product.id}">
                    <img src="${product.rasm}" class="card-img-top" alt="...">
                    <div class="card-body-1">
                        <h5 class="card-title-1">${product.title}</h5>
                        <a href="" class="yoqqanlar ">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                                class="bi bi-heart-fill" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314" />
                            </svg>
                        </a>
                        <div class="product-description">
                            <span>${product.bodyInfo}</span>
                        </div>
                        <div class="card-narx">
                            <span class="chegirma-narx">${product.chegirmaNarx}</span>
                            <span class="asl-narx">${product.aslNarx}</span>
                        </div>
                        <div class="card-btn">
                            <a href="" class="btn-harid harid">Harid qilish</a>
                            <a href="#" class="btn-savat">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                                    class="bi bi-cart-plus" viewBox="0 0 16 16">
                                    <path
                                    d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z" />
                                    <path
                                    d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </a>
        `

        document.querySelector(".card-collection-1").append(card)
        // document.querySelector(".card-collection-2").append(card)
        // document.querySelector(".swiper-slide").append(card)
    });
    products.forEach(product => {
        let card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML = `
                <a style="text-decoration: none;" href="./singlepage.html?id=${product.id}">
                    <img src="${product.rasm}" class="card-img-top" alt="...">
                    <div class="card-body-1">
                        <h5 class="card-title-1">${product.title}</h5>
                        <a href="" class="yoqqanlar ">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                                class="bi bi-heart-fill" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314" />
                            </svg>
                        </a>
                        <div class="product-description">
                            <span>${product.bodyInfo}</span>
                        </div>
                        <div class="card-narx">
                            <span class="chegirma-narx">${product.chegirmaNarx}</span>
                            <span class="asl-narx">${product.aslNarx}</span>
                        </div>
                        <div class="card-btn">
                            <a href="" id="harid" class="btn-harid harid">Harid qilish</a>
                            <a href="#" class="btn-savat">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                                    class="bi bi-cart-plus" viewBox="0 0 16 16">
                                    <path
                                    d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z" />
                                    <path
                                    d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </a>
        `

        // document.querySelector(".card-collection-1").append(card)
        document.querySelector(".card-collection-2").append(card)
        // document.querySelector(".swiper-slide").append(card)
    });


    let username = localStorage.getItem("username")
    let password = localStorage.getItem("password")
    let role = localStorage.getItem("role")
    if (username && password) {
        let shim = document.querySelector("#shim")
        shim.innerHTML = `
            <a class="account logout"  href="">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" class="bi bi-box-arrow-right" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"/>
                    <path fill-rule="evenodd" d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"/>
                </svg>
            </a>
             `
    }
    // document.querySelector("#harid").addEventListener("click", (e) => {
    //     let username = localStorage.getItem("username")
    //     let password = localStorage.getItem("password")
    //     if (username && password) {
    //         e.preventDefault()
    //         alert("harid qildingiz")
    //     }
    //     else {
    //         alert("accoutga kiring")
    //     }

    // })

    document.body.addEventListener("click", (e) => {
        if (e.target.classList.contains("harid")) {
            e.preventDefault()
            let username = localStorage.getItem("username")
            let password = localStorage.getItem("password")
            if(username && password){
                alert("harid qildingiz");
            }
           else {
            alert("accoutga kiring")
        } 
        }
        
    })

    document.body.addEventListener("click", (e) => {
        if (e.target.classList.contains("logout")) {
            e.preventDefault()
            localStorage.clear()
            window.location.reload()
        }
    })


});
