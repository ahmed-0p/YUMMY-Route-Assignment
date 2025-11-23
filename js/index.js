// ================= HTML Elements ===============
const rows = document.getElementById("dataRow");
let searchContainer = document.getElementById("searchContainer");

// ================= APP Variables ===============
const baseUrl = "https://www.themealdb.com/api/json";
const apiKey = "1";
      




$(document).ready(() => {
    searchByName("").then(() => {
        $(".loading-screen").fadeOut(500)
        $("body").css("overflow", "visible")

    })
})

function openSideNav() {
    $(".side-nav-menu").animate({
        left: 0
    }, 500)


    $(".open-close-icon").removeClass("fa-align-justify");
    $(".open-close-icon").addClass("fa-x");


    for (let i = 0; i < 5; i++) {
        $(".links li").eq(i).animate({
            top: 0
        }, (i + 5) * 100)
    }
}

function closeSideNav() {
    let boxWidth = $(".side-nav-menu .nav-tab").outerWidth()
    $(".side-nav-menu").animate({
        left: -boxWidth
    }, 500)

    $(".open-close-icon").addClass("fa-align-justify");
    $(".open-close-icon").removeClass("fa-x");


    $(".links li").animate({
        top: 300
    }, 500)
}

closeSideNav()
$(".side-nav-menu i.open-close-icon").click(() => {
    if ($(".side-nav-menu").css("left") == "0px") {
        closeSideNav()
    } else {
        openSideNav()
    }
})
// ================= API Calls ===============
async function getMeals() {
    const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    const data = await response.json();
    displayALLMeals(data.meals);
    console.log(data);
    
}

getMeals();

// ================= Display Functions ===============
function displayALLMeals(arr) {
    let allMeals = "";

    for (let i = 0; i < arr.length; i++) {
        allMeals += `
        <div class="col-md-3">
           <div onclick="getMealDetails('${arr[i].idMeal}')" class="card position-relative overflow-hidden">

                <img src="${arr[i].strMealThumb}" class="card-img-top" alt="">
                <div class="innerlayer position-absolute d-flex align-items-center text-black p-2">
                    <h3>${arr[i].strMeal}</h3>
                </div>
            </div>
        </div>`;
    }

    rows.innerHTML = allMeals;
}

// =============================CATEGORIES================================

async function getCategories() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    let data = await res.json();
    displayCategories(data.categories); 
}


function displayCategories(arr) {
    let box = "";
    for (let i = 0; i < arr.length; i++) {
        box += `
        <div class="col-md-3">
            <div onclick="filterByCategory('${arr[i].strCategory}')" 
                class="card position-relative overflow-hidden">

                <img src="${arr[i].strCategoryThumb}" class="w-100">

                <div class="innerlayer position-absolute d-flex align-items-center text-black p-2">
                    <h3>${arr[i].strCategory}</h3>
                </div>

            </div>
        </div>`;
    }
    document.getElementById("dataRow").innerHTML = box;
}


async function filterByCategory(category) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    let data = await res.json();
    displayALLMeals(data.meals);
}

// =============================AREA================================


async function getArea() {

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    let data = await res.json();
    displayArea(data.meals); 
    
}


function displayArea(arr) {
    let box = "";
    for (let i = 0; i < arr.length; i++) {
        box += `
        <div class="col-md-3">
            <div onclick="filterByArea('${arr[i].strArea}')" 
                class="card position-relative overflow-hidden">

                <i class="fa-solid fa-house-laptop fa-4x"></i>

                <div class="innerlayer position-absolute d-flex align-items-center text-black p-2">
                    <h3>${arr[i].strArea}</h3>
                </div>

            </div>
        </div>`;
    }
    document.getElementById("dataRow").innerHTML = box;
}


async function filterByArea(area) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data = await res.json();
    displayALLMeals(data.meals);
}

// =============================INGREDIENTS================================

async function getIngredients() {

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    let data = await res.json();
    displayIngredients(data.meals); 
    
}


function displayIngredients(arr) {

    let box = "";
    for (let i = 0; i < arr.length; i++) {
            let description = arr[i].strDescription
            ? arr[i].strDescription.split(" ").slice(0, 20).join(" ")
            : "";
        box += `
        <div class="col-md-3">
            <div onclick="filterByIngredients('${arr[i].strIngredient}')" 
                class="card position-relative overflow-hidden">

                <i class="fa-solid fa-drumstick-bite fa-4x text-center justify-content-center align-items-center"></i>

                <div class="innerlayer position-absolute d-flex align-items-center text-black p-2">
                    <h3>${arr[i].strIngredient}</h3>
                    
                </div>
                   <p>${description}</p>
            </div>
        </div>`;
    }
    document.getElementById("dataRow").innerHTML = box;
}


async function filterByIngredients(ingredients) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`);
    let data = await res.json();
    displayALLMeals(data.meals);
}


async function getMealDetails(idMeal) {
    closeSideNav()
    document.getElementById("dataRow").innerHTML = ""
    $(".inner-loading-screen").fadeIn(300)

    searchContainer.innerHTML = "";
    let respone = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`);
    respone = await respone.json();

    displayMealDetails(respone.meals[0])
    $(".inner-loading-screen").fadeOut(300)

}


function displayMealDetails(meal) {
    
    searchContainer.innerHTML = "";


    let ingredients = ``

    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`
        }
    }

    let tags = meal.strTags?.split(",")
    // let tags = meal.strTags.split(",")
    if (!tags) tags = []

    let tagsStr = ''
    for (let i = 0; i < tags.length; i++) {
        tagsStr += `
        <li class="alert alert-danger m-2 p-1">${tags[i]}</li>`
    }



    let cartoona = `
    <div class="col-md-4 text-white">
                <img class="w-100 rounded-3" src="${meal.strMealThumb}"
                    alt="">
                    <h2>${meal.strMeal}</h2>
            </div>
            <div class="col-md-8 text-white">
                <h2>Instructions</h2>
                <p>${meal.strInstructions}</p>  
                <h3><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
                <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
                <h3>Recipes :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    ${ingredients}
                </ul>

                <h3 class="p-2">Tags :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    ${tagsStr}
                </ul>

                <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a>
                <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
            </div>`

    document.getElementById("dataRow").innerHTML = cartoona
}















// =========================SEARCH============================
function displaySearchInputs() {
    let searchInputResult = `
    <div class="row py-4">
        <div class="col-md-6">
            <input type="text" onkeyup="getSearchByName(this.value)" class="form-control text-white bg-transparent" placeholder="Search By Name">
        </div>
        <div class="col-md-6">
            <input type="text" onkeyup="getSearchByFirstLetter(this.value)" class="form-control text-white bg-transparent" placeholder="Search By First Letter" maxlength="1">
        </div>
    </div>`
    searchContainer.innerHTML = searchInputResult;
    dataRow.innerHTML = ``;
}
async function getSearchByName(searchQuery) {
    let searchByNameAPI = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
    let searchByNameList = await searchByNameAPI.json();
    displaySearchByName_FirstLetter(searchByNameList);
}
async function getSearchByFirstLetter(searchQuery) {
    let searchByFirstLetterAPI = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
    let searchByFirstLetterList = await searchByFirstLetterAPI.json();
    displaySearchByName_FirstLetter(searchByFirstLetterList);
}
function displaySearchByName_FirstLetter(searchQuery) {
    if (searchQuery.meals != null)
        displayALLMeals(searchQuery.meals);
}


// =========================CONTACT US============================


function showContacts() {
    searchContainer.innerHTML = ``;//to hide the search when we display the meal.
    let result = `
    <div class="min-vh-100 w-75 mx-auto d-flex align-items-center justify-content-center">

                    <form action="#">
                        <div class="row g-4" id="">
                            <div class="col-md-6">
                                <input type="text" id="nameInput"  class="form-control "
                                    placeholder="Enter Your Name">
                                <p id="nameAlert" class="alert alert-danger w-100 mt-2 d-none text-center">
                                    Special characters and numbers not allowed
                                </p>
                            </div>
                            <div class="col-md-6">
                                <input type="email" id="emailInput" class="form-control "
                                    placeholder="Enter Your Email">
                                <p id="emailAlert" class="alert alert-danger w-100 mt-2 d-none text-center">
                                    Email not valid *exemple@yyy.zzz
                                </p>
                            </div>
                            <div class="col-md-6">
                                <input type="tel" id="phoneInput"  class="form-control "
                                    placeholder="Enter Your Phone">
                                <p id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none text-center">
                                    Enter valid Phone Number
                                </p>
                            </div>
                            <div class="col-md-6">
                                <input type="number" id="ageInput"  class="form-control "
                                    placeholder="Enter Your Age" min="18" max="60">
                                <p id="ageAlert" class="alert alert-danger w-100 mt-2 d-none text-center">
                                    Enter valid age
                                </p>
    
                            </div>
                            <div class="col-md-6">
                                <input type="password" id="passInput"  class="form-control "
                                    placeholder="Enter Your Password">
                                <p id="passAlert" class="alert alert-danger w-100 mt-2 d-none text-center">
                                    Enter valid password *Minimum eight characters, at least one letter and one number:*
                                </p>
                            </div>
                            <div class="col-md-6">
                                <input type="password" id="repassInput"  class="form-control "
                                    placeholder="RePassword">
                                <p id="repassAlert" class="alert alert-danger w-100 mt-2 d-none text-center">
                                    Enter valid repassword
                                </p>
                            </div>
                            <div class="col text-center">
                                <button id="submitBtn" class="btn btn-outline-danger cursor-pointer" disabled>Submit</button>
                            </div>
                        </div>
                    </form>
                </div>   
    `
    dataRow.innerHTML = result;
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const phoneInput = document.getElementById('phoneInput');
    const ageInput = document.getElementById('ageInput');
    const passInput = document.getElementById('passInput');
    const repassInput = document.getElementById('repassInput');
    const nameAlert = document.getElementById('nameAlert');
    const emailAlert = document.getElementById('emailAlert');
    const phoneAlert = document.getElementById('phoneAlert');
    const ageAlert = document.getElementById('ageAlert');
    const passAlert = document.getElementById('passAlert');
    const repassAlert = document.getElementById('repassAlert');

    nameInput.addEventListener('blur', () => {
        if (nameInput.value !== '' && nameRegexFunc(nameInput.value))
            nameAlert.classList.replace('d-block', 'd-none');
        else
            nameAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    nameInput.addEventListener('input', () => {
        if (nameInput.value !== '' && nameRegexFunc(nameInput.value))
            nameAlert.classList.replace('d-block', 'd-none');
        else
            nameAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    emailInput.addEventListener('blur', () => {
        if (emailInput.value.trim() !== '' && emailRegexFunc(emailInput.value))
            emailAlert.classList.replace('d-block', 'd-none');
        else
            emailAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    emailInput.addEventListener('input', () => {
        if (emailInput.value !== '' && emailRegexFunc(emailInput.value))
            emailAlert.classList.replace('d-block', 'd-none');
        else
            emailAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    phoneInput.addEventListener('blur', () => {
        if (phoneInput.value.trim() !== '' && phoneRegexFunc(phoneInput.value))
            phoneAlert.classList.replace('d-block', 'd-none');
        else
            phoneAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    phoneInput.addEventListener('input', () => {
        if (phoneInput.value !== '' && phoneRegexFunc(phoneInput.value))
            phoneAlert.classList.replace('d-block', 'd-none');
        else
            phoneAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    ageInput.addEventListener('blur', () => {
        if (ageInput.value !== '' && ageRegexFunc(ageInput.value))
            ageAlert.classList.replace('d-block', 'd-none');
        else
            ageAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    ageInput.addEventListener('input', () => {
        if (ageInput.value !== '' && ageRegexFunc(ageInput.value))
            ageAlert.classList.replace('d-block', 'd-none');
        else
            ageAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    passInput.addEventListener('blur', () => {
        if (passInput.value !== '' && passRegexFunc(passInput.value))
            passAlert.classList.replace('d-block', 'd-none');
        else
            passAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    passInput.addEventListener('input', () => {
        if (passInput.value !== '' && passRegexFunc(passInput.value))
            passAlert.classList.replace('d-block', 'd-none');
        else
            passAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    repassInput.addEventListener('blur', () => {
        if (repassInput.value !== '' && passRegexFunc(repassInput.value) && repassInput.value === passInput.value)
            repassAlert.classList.replace('d-block', 'd-none');
        else
            repassAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
    repassInput.addEventListener('input', () => {
        if (repassInput.value !== '' && passRegexFunc(repassInput.value) && repassInput.value === passInput.value)
            repassAlert.classList.replace('d-block', 'd-none');
        else
            repassAlert.classList.replace('d-none', 'd-block');
        checkAllValidation();
    });
}

function emailRegexFunc(value) {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailRegex.test(value);
}

function nameRegexFunc(value) {
    const nameRegex = /^[A-Za-z]+$/;
    return nameRegex.test(value);
}

function phoneRegexFunc(value) {
    const phoneRegex = /^(\d{10}|\d{11})$/;
    return phoneRegex.test(value);
}

function ageRegexFunc(value) {
    const ageRegex = /^(1[8-9]|[2-5][0-9]|60)$/;
    return ageRegex.test(value);
}
function passRegexFunc(value) {
    const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return passRegex.test(value);
}
function checkAllValidation() {
    const submitBtn = document.getElementById('submitBtn');
    if (nameRegexFunc(nameInput.value) && emailRegexFunc(emailInput.value) && phoneRegexFunc(phoneInput.value) && ageRegexFunc(ageInput.value) && passRegexFunc(passInput.value) && passRegexFunc(repassInput.value) && repassInput.value === passInput.value) {
    
        submitBtn.removeAttribute('disabled');
    }
    else {

        submitBtn.setAttribute('disabled', '');
    }
}
