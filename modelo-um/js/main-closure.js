(function() {
    const form = document.getElementById("formCliente");
    const lista = document.getElementById("listaClientes");

    form.addEventListener("submit", function(event) {
        event.preventDefault(); // evita reload

        const cliente = {
            nome: document.getElementById("nome").value,
            cpfCnpj: document.getElementById("cpfCnpj").value,
            email: document.getElementById("email").value,
            telefone: document.getElementById("telefone").value,
            dataNascimento: document.getElementById("dataNascimento").value
        };

        console.log(cliente);

        adicionarNaLista(cliente);

        form.reset();
    });

    const cpfCnpjInput = document.getElementById("cpfCnpj");

    cpfCnpjInput.addEventListener("input", function() {
        const valor = cpfCnpjInput.value.toUpperCase().replace(/[^a-zA-Z0-9]/g, "");

        if (valor.length <= 11) {
            cpfCnpjInput.value = valor.replace(/([A-Z0-9]{3})([A-Z0-9]{3})([A-Z0-9]{3})([0-9]{2})?/, "$1.$2.$3-$4").replace(/[-.]?$/, "");
        } else {
            cpfCnpjInput.value = valor.replace(/([A-Z0-9]{2})([A-Z0-9]{3})([A-Z0-9]{3})([A-Z0-9]{4})([0-9]{2})?/, "$1.$2.$3/$4-$5").replace(/[-./]?$/, "");
        }
    });


    function adicionarNaLista(cliente) {
        const item = document.createElement("li");
        item.classList.add("list-group-item");

        item.innerHTML = `
            <strong>${cliente.nome}</strong><br>
            Email: ${cliente.email}<br>
            Tel: ${cliente.telefone} | Nasc: ${cliente.dataNascimento} | CPF/CNPJ: ${cliente.cpfCnpj}
        `;

        lista.appendChild(item);
    }
})();