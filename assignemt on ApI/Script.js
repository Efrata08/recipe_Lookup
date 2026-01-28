// let account1 = 'e9ebc120bacf4b95b8daf980e103e82a';
let account2 = '72038b3450343b88c6900c7d0055b50';
let account3 = '36a08086d7b84b5f98024f59968aabc6';
let account4 = '759453bed0304f30af4cee171ba96b8e';
let account5 = 'd8fcc6dcc74b413ab0c7e92c24a6f469';
let account6 = '759453bed0304f30af4cee171ba96b8e';
let account7 = 'cce409c436574c85b4b8326b16e5d20e';
// let account9 = 'd2aaca8fb28f4852b1bc8f8df9116651';



const Apikey = account1;
container = document.getElementById('meal-result')
// const input = document.getElementById('search-input').value.trim;
const url = `https:api.spoonacular.com/recipes/random?apiKey=${Apikey}`

let body = document.querySelector(".body")
let card
let rel_ind
let ingr = []
// Random Recipe Generator
let idOfFood = []
let arr = []
container = document.getElementById('meal-result')
function randomRecipe() {
  fetch(url).then((response) => {
    return response.json()
  }).then((data) => {
    console.log(data)
    let image = data.recipes[0].image 
    let source = data.recipes[0].cuisines
    let name = data.recipes[0].title
    idOfFood.push(data.recipes[0].id)

    container.innerHTML = container.innerHTML + `<div class = "meal-item">
<div class = "meal-img">
  <img class = 'image2'src = '${image}' alt = "food">
</div>
<div class = "meal-name">
  <h3>${name}</h3>
  <p>${source}</p>
  <button class = "recipe-btn" id = "recipe-btn">Get Recipe</button>
</div>
</div>`

    arr.push(data)
    card = document.querySelectorAll(".recipe-btn")
    console.log(Boolean(data.recipes[0].image))

    
  })
}


// window.onload = randomRecipe()
try {
  document.querySelector(".container").addEventListener('load', rep())
} catch (error) {
  
}


function rep(){
  for (i = 0; i < 3; i++) {
    randomRecipe()
  }
}
function x() {
  try {
    card.forEach(function (element, index) {
      element.addEventListener("click", () => {
        rel_ind = idOfFood[index]
        console.log(idOfFood[index])
        new_page(rel_ind)
      })
    })
  } catch (error) {
    
  }
  
}

setTimeout(() => {
  x()
}, 1000);


function new_page(index) {
  // console.log("new_page")
  // console.log("hi")
  const url2 = `https://api.spoonacular.com/recipes/${index}/information?apiKey=${Apikey}`
  fetch(url2).then((response) => {
    return response.json();
  }).then((data) => {
    body.innerHTML = ` <section>
    <div class="ui link centered cards" style="width: 100%; height: auto;  ">
      <div class="card card_custom" >
        <div class="image">
          <img src="bg1.jpg">
        </div>
        <div class="content">
          <div class="description">
            <hr class="line">
            <h1 class="title">Chicken Burger</h1>
              <p><span class="title_span">Cuisine:</span> <span class="cusine">American</span> </p> 
              <p><span class="title_span">Dish-Type:</span> <span class="dish_type">American</span></p>
              <p><span class="title_span">Servings:</span> <span class="servings">American</span> <span>People</span> </p>
              <p><span class="title_span">Ready In </span> <span class="ready_min">American</span></p>
          </div>
        </div>
    
      </div>

    </section>

    <section class="sec">
      <div class="header2">
        <p>Ingredients</p>
        <!-- <hr class="ing_line"> -->
      </div>
      
      <div class="cont-ing">
        
      </div>
    </center>

    </section>
    <section class = 'cardOfInstruct'>
    
    <div class="header1">
      <p>Instructions</p>
    </div>
    
    <div class="cont-">  
      
    </div>
  </section>
    
    `
    console.log(data)
    ingr.push(data)
    console.log(ingr)
    let child 
    for (const i in ingr[0].extendedIngredients){
      let img = ingr[0].extendedIngredients[i].image
      let amount = ingr[0].extendedIngredients[i].original
      child = document.createElement("div")
      child.classList.add("ing_new")
      child.innerHTML= `<div  class="ing-image" style="background-color:#e7e7e7;background-image:
      url(https://spoonacular.com/cdn/ingredients_500x500/${img})
      ;background-size:cover;background-position:center;"></div>
                        <p class="ingName">
                          ${amount}
                        </p>
                        `

      document.querySelector(".cont-ing").appendChild(child)

    }
    let inte = "International"
    let dish = 'Anytime'
    let serve = 'Not Specified'
    let time = 'Depends'
     document.querySelector(".image > img").src = `${ingr[0].image}`
     document.querySelector(".title").textContent = `${ingr[0].title}`

     document.querySelector(".cusine").textContent = `${ingr[0].cuisines[0] ? ingr[0].cuisines[0] : inte}`
     document.querySelector(".dish_type").textContent = `${ingr[0].dishTypes.join(", ") ? ingr[0].dishTypes.join(", ") : dish}`
     document.querySelector(".servings").textContent = `${ingr[0].servings ? ingr[0].servings : serve}`
     document.querySelector(".ready_min").textContent = `${ingr[0].readyInMinutes ? ingr[0].readyInMinutes : time } minutes`

     for (const i in ingr[0].analyzedInstructions[0].steps){
        let x = document.createElement("p")
        x.innerHTML = `Step ${ingr[0].analyzedInstructions[0].steps[i].number} : ${ingr[0].analyzedInstructions[0].steps[i].step}`
        document.querySelector(".cont-").appendChild(x)
     }
  })
}
// let search_bar = document.querySelector(".search-control")
// search_bar.addEventListener("click", () =>{
//   // console.log("new click")
//   // document.getElementById("search_div").style.translate = "0px -180px !important;"

// })

let configApiUrl = "https://api.spoonacular.com/recipes/complexSearch?apiKey=";
let totalData = [];
let inputText;
let resultDiv = document.getElementById("results_cont");
let search_data = []   


function search(){

  if(document.getElementById("txtSearch").value !== ""){
   inputText = document.getElementById("txtSearch").value;
   let APIKey_new = account1;
   let fetchURL = configApiUrl + APIKey_new + "&query=" + inputText;
   document.querySelector('.loader-outer').style.display = "block"
   window.scrollBy(0,500)
   fetch(fetchURL)
   .then(function(response){
     return response.json();
   })
   .then(function(data){
     console.log(data);
     search_data.push(data)
     if(data.results.length > 0) {
       totalData = data.results;
       buildDOM();
       document.querySelector('.loader-outer').style.display = "none"
       document.getElementById("search_body").style.display ="flex"
      }else{
        document.querySelector('.loader-outer').style.display = "none"
        resultDiv.classList.add("flex_center_center")
        let p = document.createElement("p")
        p.classList.add("msg")
        p.innerText ="Sorry, There Is No Such Food!"
        resultDiv.appendChild(p)
     }
   })
  }
  else{
    resultDiv.innerHTML = "please enter the name of the food";
  }
}


function buildDOM(){
  console.log("dom")
 
    resultDiv.innerHTML = ``;
    for(let i = 0; i < totalData.length; i++){
      let img = document.createElement("img");
      let div = document.createElement('div');
      div.setAttribute("class", "col-sm-3");
      div.innerHTML += '<img class="img-fluid" src="'+totalData[i].image+'">'
      div.innerHTML += '<h3>' + totalData[i].title +'</h3>' ;
      div.innerHTML += '<button onmouseover ="y()" class = "recipe-btn recipe_btn_new">Get recipe</button>'
      resultDiv.appendChild(div);
    }
    }
function y() {
  // console.log("y()")
  card  = document.querySelectorAll(".recipe_btn_new")
  card.forEach(function (element, index) {
    element.addEventListener("click", () => {
      rel_ind = search_data[0].results[index].id
      console.log(search_data[0].results[index])
      new_page(rel_ind)
    })
  }) 
}


document.getElementById('txtSearch').addEventListener('keydown', (event) => {
  if (event.keyCode === 13) {
    console.log('heyy')
    search();
  }
});















































