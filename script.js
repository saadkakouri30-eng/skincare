const navMenu = document.getElementById("navMenu");
const burgerBtn = document.getElementById("burgerBtn");

burgerBtn.addEventListener("click", function () {
    navMenu.classList.toggle("active");
    burgerBtn.classList.toggle("active");
});


// select all buttons with class "btn"
const arrowButtons = document.querySelectorAll(".nav-menu .btn");

arrowButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault(); // prevent any default link behavior

        // find the closest <li> parent
        const li = button.closest("li");

        // toggle "active" class on the li
        li.classList.toggle("active");
    });
});





const products = document.querySelectorAll(".product");

products.forEach(product => {
    product.addEventListener("click", function (e) {
        // if user clicks the add-to-cart link, don't trigger product click logic
        if (e.target.closest(".ancor a")) return;

        const isActive = this.classList.contains("active");

        // remove active from all products
        products.forEach(item => item.classList.remove("active"));

        // if clicked product was not active, activate it
        if (!isActive) {
            this.classList.add("active");
        }
    });
});


const buttons = document.querySelectorAll('.services button');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        button.parentElement.classList.toggle('active');
    });
});
