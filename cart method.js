class Product {
    constructor(productName, productPrice) {
        this.productName = productName;
        this.productPrice = productPrice;
    } 
}

class CartSystem {
    constructor() {
       this.currentCart = [];
    }

    addProductToCart(productName, productPrice) {
        const addProduct = new Product(productName, productPrice);

        this.currentCart.push(addProduct);
        console.log(`${productName} has been added to your cart !`)
    }

    showCart(){
        console.log(`My Cart: `)
        this.currentCart.forEach(item => {
            console.log(`- ${item.productName}`)
        })
    }
}

const myCart = new CartSystem();
myCart.addProductToCart("susu")
myCart.showCart();


