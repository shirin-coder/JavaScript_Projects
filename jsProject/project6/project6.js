

function rollDice() {
    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");

    const values = []
    const images = []
    //[
        //"<img src='2.png'>",
        //"<img src='5.png'>",
        //"<img src='1.png'>"
    //]
    

    for (let i = 0; i < numOfDice; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value)
        images.push(`<img src="${value}.png">`)
    }
    console.log(values);
    console.log(images);

    diceResult.textContent = `dice: ${values.join(', ')}`;
    diceImages.innerHTML = images.join('');
                           
                          //<div id="diceImages">
                            //<img src="2.png">
                            //<img src="5.png">
                            //<img src="1.png">
                        //</div>


}