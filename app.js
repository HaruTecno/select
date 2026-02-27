const btnCargar=document.getElementById("btnCargar");
btnCargar.addEventListener("click", () => {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(usuarios => {
        let select = document.getElementById("miSelect");
        let opciones = '<option value="">Selecciona un usuario...</option>';
        let datos=document.getElementById("datos");
        let texto="";
        usuarios.forEach(usr => {
            texto+= `<h3 class="card-title">${usr.name}</h3>
            <p class="card-text">${usr.website}</p>`;
            opciones += `<option value="${usr.id}">${usr.username}</option>`;
        });
        datos.innerHTML = texto;
        select.innerHTML = opciones;
    })
})