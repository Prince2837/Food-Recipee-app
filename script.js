const search = document.querySelector(".search");
const button = document.querySelector(".button");
const card =  document.getElementById("card");
const recipeDetails = document.querySelector(".recipe-details");
const recipeInfo = document.querySelector(".recipe-info");
const recipeclosebtn = document.querySelector(".recipe-closebtn");

const getrecipe = async () =>{
    card.innerHTML="Fetching....!";
    let recipe = search.value;
    const apiURL = `https://themealdb.com/api/json/v1/1/search.php?s`;
//    const API = https://themealdb.com/api/json/v1/1/search.php?s
    const res = await fetch(apiURL);
    const data = await res.json();
     const recipedata = data;
     console.log(recipedata);
     card.innerHTML="";

    recipedata.meals.forEach(meal =>{             

       const newitemdiv = document.createElement('div');
       newitemdiv.classList.add('getrecipe');
       newitemdiv.innerHTML = `<img src = "${meal.strMealThumb}">
       <h2>${meal.strMeal}</h2>
       <p> <span>${meal.strArea}</span> Dish</p>
       <p>Belongs to <span>${meal.strCategory}</span> category</p>` 

       const button=document.createElement('button');
       button.textContent="View Reciepe";
       newitemdiv.appendChild(button);
       card.appendChild(newitemdiv);


       button.addEventListener("click",()=>{
        getinformation(meal);
       });

    });   
}


const getIngredients = (meal) => {
    let ingredientsList = "";
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        if (ingredient) {
            const measure = meal[`strMeasure${i}`];
            ingredientsList += `<li>${measure} ${ingredient}</li>`;
        } else {
            break;  
        }
    }
    return ingredientsList;
};

const getinformation=(meal)=>{
     recipeInfo.innerHTML = `
     <h1 class = "mealname">${meal.strMeal}</h1>
      <h2 class = "ingredents" >Ingredents : </h2>
     <ul class = "ingredientlist">${getIngredients(meal)} </ul>
     <div class = "maininstruct">
    <h2 class = "ingredents" >Instructions : </h2>
    <p class = "instructions">${meal.strInstructions}</p>
    </div>
     `
     ;
     recipeInfo.parentElement.style.display = "block";
}   

recipeclosebtn.addEventListener("click", ()=>{
    recipeInfo.parentElement.style.display = "none";
})

button.addEventListener("click", (e)=>{
    getrecipe();
 });