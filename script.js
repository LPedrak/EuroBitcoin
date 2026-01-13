function convertir() {
    let euro = document.getElementById("euro").value;

    let taux = 77600;

    let bitcoin = euro * taux;

    document.getElementById("resultat").textContent =
        euro + " € = " + bitcoin + " BTC ";
}