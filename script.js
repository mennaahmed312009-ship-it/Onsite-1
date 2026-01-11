const prices = [150, 300, 450, 600];

const discounted = prices.map( price => price * 0.8);
console.log=("Discounted is : ", discounted );

const affordable = discointed.filter(price => price <= 400);
console.log=("filter is : ",affordable);