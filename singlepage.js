document.addEventListener("DOMContentLoaded", (e)=>{
    let urlString = window.location.search
    let urlParams = new URLSearchParams(urlString)
    let id = urlParams.get("id")
    let allProducts = products.find(r => r.id == id)
    console.log(allProducts);
    

    document.querySelector(".card-img-top").src = allProducts.rasm
    document.querySelector(".title").innerHTML = allProducts.title
    document.querySelector(".product-description-0").innerHTML = allProducts.bodyInfo
    document.querySelector(".product-description-1").innerHTML = allProducts.bodyInfoS1
    document.querySelector(".product-description-2").innerHTML = allProducts.bodyInfoS2
    document.querySelector(".asl-narx").innerHTML = allProducts.aslNarx
    document.querySelector(".chegirma-narx").innerHTML = allProducts.chegirmaNarx
})