document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-include]").forEach(el => {
        fetch(el.dataset.include)
            .then(res => res.text())
            .then(data => {
                el.innerHTML = data;
                initHeader();
            });
    });
});

function initHeader() {
    const header = document.querySelector(".header");
    let lastScroll = 0;

    if (!header) return;

    window.addEventListener("scroll", ()=>{
        const currentScroll = window.scrollY;

        if(currentScroll <= 0){
            header.classList.remove("hide");
            return;
        }

        if(currentScroll > lastScroll){
            header.classList.add("hide");
        } else {
            header.classList.remove("hide");
        }

        lastScroll = currentScroll;
    });
}