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
        const addProduct = new Product(productName, Number(productPrice));

        this.currentCart.push(addProduct);
        console.log(`${productName} has been added to your cart !`)
    }

    showCart(){
        
        let result = 0;

        console.log(`My Cart: `)
        this.currentCart.forEach(item => {
            console.log(`- ${item.productName} : Rp.${item.productPrice}`)
            result += item.productPrice;
    
        });
        console.log(`total: ${result}`);
    }
}

const myCart = new CartSystem();
myCart.addProductToCart("milk", "10000")
myCart.addProductToCart("egg", "5000")
myCart.showCart();


