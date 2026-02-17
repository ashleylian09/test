let stock = []

function generateStock(){
    for (let i = 0; i < 50; i++) {
        let x = generateRandomNumber()
        if (x == 1){
            stock.push("carrot")
        }else if (x == 2){
            stock.push("apple")
        }else if (x == 3){
            stock.push("banana")
        }else if (x == 4){
            stock.push("mango")
        }
    }
}

function generateRandomNumber(){
    x = Math.floor(Math.random()*4)+1
    console.log(x)

    return x
}

function getValue(){
    let x = document.getElementById("stockItem").value
    if (x == "carrots"){
        y = "carrot"
    }else if (x == "apples"){
        y = "apple"
    }else if (x == "bananas"){
        y = "banana"
    }else if (x == "mangoes"){
        y = "mango"
    }
    console.log(stock)
    checkStock(y)
    document.getElementById("item").innerHTML = "Item: " + x
}

function checkStock(item){
    x = 0
    for (let i = 0; i < stock.length; i++) {
        if (stock[i] == item) {
            x += 1
        }
    }

    document.getElementById("amount").innerHTML = "Amount: " + x
}