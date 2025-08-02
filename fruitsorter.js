let fruit = ["🍎", "🍊", "🍎", "🍎", "🍊"]
let appleShelf = document.getElementById("apple-shelf")
let orangeShelf = document.getElementById("orange-shelf")

for(i = 0; i < fruit.length; i ++){
appleShelf.textContent = fruit[0] + fruit[2] + fruit[3]
orangeShelf.textContent = fruit[1] + fruit[4]
}