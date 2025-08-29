
function validarFormulario() {
    let valido = true;
    // Selecciono también los campos de tipo email y textarea para validarlos
    const inputs = document.querySelectorAll('input[type="text"], input[type="number"], input[type="email"], textarea, select');

    inputs.forEach(input => {
        if (input.value.trim() === '') {
            valido = false;
            input.classList.add('is-invalid'); // Hace que se indique el error en los inputs (Bootstrap agrega el rojo)
        } else {
            input.classList.remove('is-invalid');
        }
    });

    return valido;
}

// Nos aseguramos de que el HTML haya cargado antes de que los listeners funcionen.
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Previene el envío del formulario para realizar la validación y así evitar la recarga del sitio
            event.preventDefault();

            if (!validarFormulario()) {
                // Si la validación falla, muestra una alerta
                alert('Por favor, completa todos los campos obligatorios.');
            } else {
                // Si la validación es exitosa, se puede enviar el formulario
                // (si se pudiera, aquí iría el código para enviar los datos a un servidor)
                alert('Formulario enviado con éxito.');
                
                // Limpieza del formulario después de un envío exitoso
                contactForm.reset(); 
            }
        });
    }
});
