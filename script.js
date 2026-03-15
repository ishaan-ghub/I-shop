let productsWrapper = document.getElementById("productsWrapper")
let cart = document.getElementById("cart")
let cartContainer = document.getElementById("cartContainer")

let cartItems = []

window.addEventListener("load", displayCartItems);

function scrollToHomeContainer(){
    let homeContainer = document.getElementById("homeContainer")
    homeContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
      })
}

function scrollToCartContainer(){
    cartContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
      })
}

function scrollToProductWrapper(){
    productsWrapper.scrollIntoView({
        behavior: "smooth",
        block: "start"
      })
}

async function fetchProducts(){
    try {
        let response = await fetch("https://fakestoreapi.com/products")
        // let response = await fetch("http://localhost:4000/backupAPI")
        let data = await response.json()

        data? displayProducts(data): displayLoadingScreen();

    } catch (error) {
        console.log(error)
        // document.write("<h1>Something Went Wrong.</h1>");
        let productsWrapper = document.getElementById("productsWrapper")

        productsWrapper.style.display = "flex"
        productsWrapper.style.justifyContent = "center"
        productsWrapper.style.alignItems = "center"
        productsWrapper.style.minHeight = "100vh"

        let h1 = document.createElement("h1")
        h1.textContent = "looks like an internet issue"
        productsWrapper.append(h1)
    }
}
fetchProducts();

function displayLoadingScreen(){
    let div = document.createElement("div")
    console.log(div)

    productsWrapper.style.display = "flex"
    productsWrapper.style.justifyContent = "center"
    productsWrapper.style.alignItems = "center"
    productsWrapper.style.minHeight = "100vh"

    div.setAttribute("class", "loader")
    
    productsWrapper.append(div)
}

function displayProducts(allProducts){
    allProducts.map((product)=>{

    //! Changing style

    productsWrapper.style.display = "grid"
    productsWrapper.style.justifyContent = "center"
    productsWrapper.style.alignItems = ""
    productsWrapper.style.minHeight = ""

    //! Creating elements dynamicaly

    let card = document.createElement("article")

    let figure = document.createElement("figure")
    let div = document.createElement("div")
    let section = document.createElement("section")

    let productImage = document.createElement("img")
    let cartTitle = document.createElement("h3")
    let price = document.createElement("p")
    let btn = document.createElement("button")

    price.innerHTML = `$${product.price}`
    cartTitle.textContent = product.title
    btn.textContent = "Add to cart"

    //! Setting attribute Dynamically


    card.setAttribute("class", "productCard")
    card.setAttribute("data-aos", "fade-up")
    card.setAttribute("data-aos-duration", "2000")
    productImage.setAttribute("src", product.image)

    card.append(figure, div, section)

    figure.append(productImage)
    div.append(cartTitle, price)
    section.append(btn)

    btn.addEventListener("click", ()=>{

    if("Qshopcart" in localStorage){
        cartItems = JSON.parse(localStorage.getItem("Qshopcart"))
    }

    let exsistingProduct = cartItems.find((ele)=>{
        return ele.id === product.id
    })

    if(exsistingProduct){
        exsistingProduct.quantity+=1;
    }else{
        cartItems.push({...product, quantity: 1});
    }
        localStorage.setItem("Qshopcart", JSON.stringify(cartItems))
        displayCartItems()
    });

    productsWrapper.append(card)
    })
}

// Cart Script

function displayCartItems(){
  
    let cartProducts = JSON.parse(localStorage.getItem("Qshopcart"))
    cart.innerHTML = " "

    cartContainer.style.display = "block"

    cartProducts?.map((item)=>{
        let cartCard = document.createElement("article");

        let figure = document.createElement("figure")
            let cartImg = document.createElement("img");

        let section = document.createElement("section")
            let divDesc = document.createElement("div")
                let cartTitle = document.createElement("h3");

            let divQty = document.createElement("div")
                let remBtn = document.createElement("button")
                let cartQuantity = document.createElement("p");
                let addBtn = document.createElement("button")

            let divAmount = document.createElement("div")
                let cartPrice = document.createElement("p");

        let divRemoveAll = document.createElement("div")
            let removeBtn = document.createElement("button")

         

        divDesc.setAttribute("class", "cartDesc")
        divQty.setAttribute("class", "cartQty")
        divAmount.setAttribute("class", "cartAmount")
        cartCard.setAttribute("class", "cartCard")
        cartImg.setAttribute("src", item.image)
        remBtn.setAttribute("class", "remBtn")
        addBtn.setAttribute("class", "addBtn")
        divRemoveAll.setAttribute("class", "cartRemoveAll")

        remBtn.textContent = "-"
        addBtn.textContent = "+"
        cartTitle.textContent = item.title
        cartQuantity.textContent = item.quantity
        cartPrice.textContent = `$${(item.price*item.quantity).toFixed(2)}`
        removeBtn.textContent = "remove"

        cartCard.append(figure, section, divRemoveAll);

        figure.append(cartImg)
        section.append(divDesc, divQty, divAmount)
        divDesc.append(cartTitle)
        divQty.append(remBtn, cartQuantity, addBtn)
        divAmount.append(cartPrice)
        divRemoveAll.append(removeBtn)
        remBtn.addEventListener("click", ()=>{
            let newCart = JSON.parse(localStorage.getItem("Qshopcart"))
            let exsistingProduct = newCart.find((ele)=>{
                return ele.id === item.id
            })
            
            if (exsistingProduct.quantity>1){
                exsistingProduct.quantity-=1
            }else{
                newCart = removeItemFromCart(newCart, item.id)                
            }
            localStorage.setItem("Qshopcart", JSON.stringify(newCart))
            displayCartItems()
        })

        addBtn.addEventListener("click",()=>{
            let newCart = JSON.parse(localStorage.getItem("Qshopcart"))
            let exsistingProduct = newCart.find((ele)=>{
                return ele.id === item.id

            })
            
            exsistingProduct.quantity+=1
            localStorage.setItem("Qshopcart", JSON.stringify(newCart))
            displayCartItems()
        })

        removeBtn.addEventListener("click", ()=>{
            let newCart = JSON.parse(localStorage.getItem("Qshopcart"))
            newCart = removeItemFromCart(newCart, item.id)
            
            localStorage.setItem("Qshopcart", JSON.stringify(newCart))
            displayCartItems()
        })

        cart.append(cartCard);
    });

    displayEmptyCart()
}

function removeItemFromCart(arr, id){
    for(let i=0;i<=arr.length;i++){
        if(arr[i].id == id){
            let index = i
            arr.splice(index, 1)
            return arr
        }
    }
}

function displayEmptyCart(){

    let cartBtn = document.getElementById("cartBtn")
    let localItem = JSON.parse(localStorage.getItem("Qshopcart"))

    if ("Qshopcart" in localStorage){
        if(localItem.length == 0){
            cartContainer.style.display = "none"
            cartBtn.style.display = "none"
        }else{
            cartBtn.style.display = "block"
        }
    }else{
        cartContainer.style.display = "none"
        cartBtn.style.display = "none"
    }
}