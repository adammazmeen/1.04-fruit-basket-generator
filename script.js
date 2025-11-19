const basket = [];

function addFruit() {
  const fruit = prompt('Enter a fruit to add:');
  if (fruit) {
    basket.push(fruit);
    alert(`${fruit} added to the basket!`)
  } else {
    alert('Please enter a fruit!')
  }
}

function viewBasket() {
  let basketList = 'Your basket contains:\n'
  if (basket.length === 0) {
    alert('Your basket is empty');
  } else {
    for (const fruit of basket) {
      basketList += `- ${fruit}\n`
    }
    alert(basketList);
  }
}
