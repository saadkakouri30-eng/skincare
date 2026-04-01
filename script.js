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