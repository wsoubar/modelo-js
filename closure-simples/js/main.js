(function () {
    function validarNome(nome) {
        return nome.trim().length > 0;
    }

    function validarCPF(cpf) {
        const apenasDigitos = cpf.replace(/\D/g, '');
        return /^\d{11}$/.test(apenasDigitos);
    }

    function validarEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function mostrarErro(input, valido) {
        if (valido) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
        } else {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
        }
    }

    function mostrarModalErro(mensagem, inputFoco) {
        // cria overlay
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = 0;
        overlay.style.left = 0;
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = 9999;

        // cria modal
        const modal = document.createElement('div');
        modal.style.background = '#fff';
        modal.style.padding = '20px';
        modal.style.borderRadius = '8px';
        modal.style.textAlign = 'center';
        modal.style.minWidth = '300px';

        const texto = document.createElement('p');
        texto.textContent = mensagem;

        const botao = document.createElement('button');
        botao.textContent = 'OK';
        botao.style.marginTop = '10px';

        botao.addEventListener('click', function () {
            document.body.removeChild(overlay);

            if (inputFoco) {
                inputFoco.focus();
            }
        });

        modal.appendChild(texto);
        modal.appendChild(botao);
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
    }

    document.addEventListener('DOMContentLoaded', function () {
        console.log('iniciado');

        const nomeInput = document.getElementById('nome');
        const cpfInput = document.getElementById('cpf');

        cpfInput.addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '');
        });

        cpfInput.addEventListener('blur', function () {
            const cpf = this.value;
            if (validarCPF(cpf)) {
                const apenasDigitos = cpf.replace(/\D/g, '');
                const masked = apenasDigitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
                this.value = masked;
            }
        });

        const emailInput = document.getElementById('email');
        const adicionarBtn = document.getElementById('adicionarBtn');
        const listaCadastros = document.getElementById('listaCadastros');

        adicionarBtn.addEventListener('click', function () {
            const nome = nomeInput.value;
            const cpf = cpfInput.value;
            const email = emailInput.value;

            const nomeValido = validarNome(nome);
            const cpfValido = validarCPF(cpf);
            const emailValido = validarEmail(email);

            mostrarErro(nomeInput, nomeValido);
            mostrarErro(cpfInput, cpfValido);
            mostrarErro(emailInput, emailValido);

            if (!nomeValido) {
                mostrarModalErro('Nome não é válido.', nomeInput);
                return;
            }

            if (!cpfValido) {
                mostrarModalErro('CPF não é válido.', cpfInput);
                return;
            }

            if (!emailValido) {
                mostrarModalErro('E-mail não é válido.', emailInput);
                return;
            }

            const item = document.createElement('li');
            item.className = 'list-group-item';
            item.textContent = `${nome} - CPF: ${cpf.replace(/\D/g, '')} - Email: ${email}`;
            listaCadastros.appendChild(item);

            nomeInput.value = '';
            cpfInput.value = '';
            emailInput.value = '';
            nomeInput.classList.remove('is-valid');
            cpfInput.classList.remove('is-valid');
            emailInput.classList.remove('is-valid');
        });
    });
})();