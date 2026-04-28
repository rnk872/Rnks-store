const products = [
  {name:"Potato Chips", price:20, category:"snacks"},
  {name:"Kurkure", price:20, category:"snacks"},
  {name:"Namkeen", price:30, category:"snacks"},
  {name:"Biscuits", price:25, category:"snacks"},
  {name:"Chocolate", price:10, category:"snacks"},
  {name:"Cold Drink", price:40, category:"snacks"},
  {name:"Juice", price:35, category:"snacks"},
  {name:"Water Bottle", price:20, category:"snacks"},

  {name:"Rice 1kg", price:60, category:"ration"},
  {name:"Wheat Flour", price:50, category:"ration"},
  {name:"Sugar", price:45, category:"ration"},
  {name:"Salt", price:20, category:"ration"},
  {name:"Cooking Oil", price:120, category:"ration"},
  {name:"Tea", price:150, category:"ration"},
  {name:"Coffee", price:200, category:"ration"},

  {name:"Toothpaste", price:50, category:"daily"},
  {name:"Toothbrush", price:20, category:"daily"},
  {name:"Soap", price:25, category:"daily"},
  {name:"Shampoo", price:60, category:"daily"},
  {name:"Detergent", price:80, category:"daily"},
  {name:"Bucket", price:150, category:"daily"},
  {name:"Mug", price:40, category:"daily"},
  {name:"Plate", price:60, category:"daily"},
  {name:"Glass", price:30, category:"daily"},
  {name:"Spoon Set", price:50, category:"daily"}
];

let cart = {};

function displayProducts(list){
  let container = document.getElementById("productList");
  container.innerHTML = "";

  list.forEach((p,i)=>{
    container.innerHTML += `
      <div class="product">
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${i})">Add</button>
      </div>
    `;
  });
}

displayProducts(products);

// SEARCH
document.getElementById("searchInput").addEventListener("keyup", function(){
  let val = this.value.toLowerCase();
  displayProducts(products.filter(p => p.name.toLowerCase().includes(val)));
});

// FILTER
function filterProducts(cat){
  if(cat==="all") displayProducts(products);
  else displayProducts(products.filter(p => p.category===cat));
}

// CART FUNCTIONS
function addToCart(index){
  let item = products[index];
  if(cart[item.name]){
    cart[item.name].qty++;
  } else {
    cart[item.name] = {...item, qty:1};
  }
  updateCart();
}

function updateCart(){
  let list = document.getElementById("cartItems");
  let total = 0;
  list.innerHTML = "";

  Object.values(cart).forEach(item=>{
    total += item.price * item.qty;

    list.innerHTML += `
      <li>
        ${item.name} (₹${item.price}) x ${item.qty}
        <button onclick="changeQty('${item.name}',1)">+</button>
        <button onclick="changeQty('${item.name}',-1)">-</button>
        <button onclick="removeItem('${item.name}')">❌</button>
      </li>
    `;
  });

  if(document.getElementById("carryBag").checked){
    total += 5;
  }

  document.getElementById("total").innerText = total;
}

function changeQty(name,delta){
  cart[name].qty += delta;
  if(cart[name].qty <= 0) delete cart[name];
  updateCart();
}

function removeItem(name){
  delete cart[name];
  updateCart();
}

document.getElementById("carryBag").addEventListener("change", updateCart);

// WHATSAPP
function orderWhatsApp(){
  let phone="917484820713";
  let msg="Order:%0A";

  Object.values(cart).forEach(i=>{
    msg += `${i.name} x ${i.qty} - ₹${i.price*i.qty}%0A`;
  });

  if(document.getElementById("carryBag").checked){
    msg += "Carry Bag - ₹5%0A";
  }

  msg += `Total: ₹${document.getElementById("total").innerText}`;

  window.open(`https://wa.me/${phone}?text=${msg}`);
}
