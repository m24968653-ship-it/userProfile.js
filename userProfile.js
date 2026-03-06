const user = {
    name:"Mohammed",
    age:16,
    country:"Kuwait",
    isStudent:true
}
console.log(user)

user.age = 10;
user.isStudent = false;
console.log(user)

let anthorUser = user
anthorUser.name = "Ahmed"
console.log(user)
console.log(anthorUser)