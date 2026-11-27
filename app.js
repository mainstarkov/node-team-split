const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const output = form.querySelector("output");
    const cents = Math.round(Number(values.get("total")) * 100);
    const people = Number(values.get("people"));
    const share = Math.floor(cents / people);
    const remainder = cents % people;
    const format = (value) => new Intl.NumberFormat("ru", { style: "currency", currency: "RUB" }).format(value / 100);
    output.textContent = remainder
        ? `${remainder} чел. × ${format(share + 1)}, ${people - remainder} чел. × ${format(share)}`
        : `${format(share)} с человека`;
});
