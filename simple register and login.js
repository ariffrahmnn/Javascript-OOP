class user {
    constructor(name, password) {
        this.name = name;
        this.password = password;

    }

    checkUserPassword (inputPassword) {
        return this.password === inputPassword;
    }
}

class authSystem {
    constructor() {
        this.users = [];
    }

    addUserRegister(name, password) {
        const newUser = new user(name, password)

        this.users.push(newUser);
        console.log(`User ${name} has been registered`)
    }

    loginUser(name, password) {
        const checkUser = this.users.find(user => user.name === name);
        if (!checkUser) {
            console.log(`User is not found!`);
            return;
        } 

        if (checkUser.checkUserPassword(password)) {
            console.log(`login succsesfully !`)
        } else {
            console.log(`wrong password!`)
        }
     }
}

const auth = new authSystem();

auth.addUserRegister("arif", "123");

auth.loginUser("arif", "123");




