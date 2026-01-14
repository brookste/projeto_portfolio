const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const errNome = document.querySelector('#errName');

formulario.addEventListener('submit', function (event) {

    event.preventDefault();

    const campoNome = document.querySelector('#name');
    const errNome = document.querySelector('#errNome');

    if (campoNome.value.length < 3) {
        errNome.innerHTML = 'O nome deve ter no mínimo 3 caracteres';
        campoNome.focus();
        return;
    } else {
        errNome.innerHTML = '';
    }


    const campoEmail = document.querySelector('#email');
    const errEmail = document.querySelector('#errEmail');

    if (!campoEmail.value.match(emailRegex)) {
        errEmail.innerHTML = 'Digite um e-mail válido';
        campoEmail.focus();
        return;
    } else {
        errEmail.innerHTML = '';
    }

    const campoSubject = document.querySelector('#subject');
    const errSubject = document.querySelector('#errSubject');

    if (campoSubject.value.length < 5) {
        errSubject.innerHTML = 'O assunto deve ter no mínimo 5 caracteres';
        campoSubject.focus();
        return;
    } else {
        errSubject.innerHTML = '';
    }

    const campoMessege = document.querySelector('#message');

    window.alert('Formulário enviado com sucesso!');

    campoNome.value = '';
    campoEmail.value = '';
    campoSubject.value = '';
    campoMessege.value = '';

});