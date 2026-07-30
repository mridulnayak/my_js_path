const user = {
    username :"mridul",
    price: 99,
    welcomeMessage: function(){
        console.log(`${this.username},welcome to website`);
        console.log(this);
    }
}

user.welcomeMessage()
user.username="nayak"
user.price=90
console.log(this);

function one(){
    console.log(this)
}
one()