class product {
    constructor(productName, productPrice) {
        this.productName = productName;
        this.productPrice = productPrice;
    } 
}

class cartSystem {
    constructor() {
       this.currentCart = [];
    }

    addProductToCart(productName, productPrice) {
        const addProduct = new product(productName, productPrice);

        this.currentCart.push(addProduct);
        console.log(`${productName} has been added to your cart !`)
    }
}

const myCart = new cartSystem();
myCart.addProductToCart("susu")


