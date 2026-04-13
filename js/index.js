function calcularEnvio() {
    let weight = parseFloat(document.getElementById("weight").value);
    let isInternational = document.getElementById("isInternational").checked;
    let isUrgent = document.getElementById("isUrgent").checked;

    let shippingType = "standard";
    let extraCost = false;

    if (weight > 10) {
        extraCost = true;
    }

    if (isInternational) {
        shippingType = "international";
    }

    if (isUrgent) {
        shippingType = "priority";
    }

    document.getElementById("resultado").innerText =
        "Tipo: " + shippingType + " | Costo extra: " + extraCost;
}