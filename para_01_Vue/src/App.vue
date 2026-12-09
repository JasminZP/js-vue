<script setup>
import {ref} from 'vue';
let quantity = ref(1)
let price = 2499

function increase(){
  quantity.value++
}
function decrease(){
  if (quantity.value > 1){
    quantity.value--;
  }
}
function reset(){
  quantity.value = 1;
}

</script>

<template>
  <main class = "shop">
    <h1>Vue shop</h1>
    <article class = "product-card">
      <img src ="./assets/img.png" class = "product-img" alt = "Headphones">
      <h1>Headphones</h1>
      <p class ="description">Bluetooth 5.3, up to 40 hours</p>
      <p class = "price">2499 uah</p>
      <div class="quantity">
        <span>Quantity:</span>
        <button type = "button" @click = 'decrease()'>-</button>
        <span class = "number">{{quantity}}</span>
        <button type = "button" @click = 'increase()'>+</button>
      </div>
      <p class = "total">Загальна вартість: {{ price * quantity }} uah</p>
      <button type = "button" class="reset" @click = "reset()">Reset quantity</button>
    </article>


  </main>


</template>

<style scoped>
*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body{
  background: aliceblue;
  color: #8ebce8;
}
.shop{
  max-width: 420px;
  margin: 40px 0;
  padding: 0 20px;
}
h1{
  text-align: center;
  color: #2a60a1;
}
.product-card{
  padding: 20px;
  background-color: aliceblue;
  border-radius: 10px;
  box-shadow: 5px 5px 7px #202020;
}
h2{
  font-size: 12px;
  margin: 20px 0 10px 0;
}
.description{
  color: #254061;
}
.price{
  font-size: 25px;
  font-weight: bold;
}
.quantity{
  display: flex;
  align-items: center;
  gap: 12px;
}
.quantity span:first-child{
  margin-right: auto;

}
button{
  border: none;
  border-radius: 10px;
  padding: 10px 15px;
  background-color: #9ab1cc;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
}
button:hover{
  background-color: #8ca2b5;
}
.number{
  min-width: 25px;
  text-align: center;
  font-weight: bold;
}
.total{
  margin: 20px 0;
  padding: 15px 0;
  border-top: 1px solid aliceblue;
  font-weight: bold;
  color: #7699b8;
}
.reset{
  width: 100%;
  background-color: #1e3347;
}
.product-img{
  width: 100%;
  height: 220px;
  object-fit: contain;
  border-radius: 15px;
}
</style>