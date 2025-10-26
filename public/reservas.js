document.addEventListener('DOMContentLoaded', () => {
  const checkFacilidades = document.getElementById('checkFacilidades');
  const checkUtensilios = document.getElementById('checkUtensilios');
  const bloqueFacilidades = document.getElementById('bloqueFacilidades');
  const bloqueUtensilios = document.getElementById('bloqueUtensilios');
  const btnPlus = document.getElementById('btnPlus');

  let utensilioCount = 1; // ya existe uno en el HTML
  const maxUtensilios = 3; // máximo permitidog

  function actualizarBloques() {
    bloqueFacilidades.style.display = checkFacilidades.checked ? 'block' : 'none';
    bloqueUtensilios.style.display = checkUtensilios.checked ? 'block' : 'none';
  }

  checkFacilidades.addEventListener('change', actualizarBloques);
  checkUtensilios.addEventListener('change', actualizarBloques);

  actualizarBloques();

  btnPlus.addEventListener('click', (e) => {
    e.preventDefault(); // evita recargar el formulario


    // verificar límite
    if (utensilioCount >= maxUtensilios) {
      alert('Solo se pueden agregar hasta 3 utensilios.');
      return;
    }
    /*// validar seleccion y cantidad antes de selecionar
    const currentSelect = bloqueUtensilios.querySelector('select');
    const cValue = document. querySelector('input [type="number"]');
    
    const selectValue=currentSelect.value;
    const cantidadValue=currentInput.value;
    if(!selectValue || !cantidadValue){
      alert ('Por favor seleccione un utencilio y una cantidad antes de agregar.')
   return;
    }
   */
    utensilioCount++;

    // contenedor del nuevo bloque
    const div = document.createElement('div');
    div.classList.add('utensilio-item');

    // label para el select
    const labelSelect = document.createElement('label');
    labelSelect.setAttribute('for', 'utensilios' + utensilioCount);
    labelSelect.textContent = 'Seleccione utensilio:';

    // clonar el select original
    const firstSelect = document.querySelector('#bloqueUtensilios select');
    const newSelect = firstSelect.cloneNode(true);
    newSelect.id = 'utensilios' + utensilioCount;
    newSelect.name = 'utensilios[]';
    newSelect.value = ""; // reiniciar selección

    // label para la cantidad
    const labelCantidad = document.createElement('label');
    labelCantidad.setAttribute('for', 'cantidad' + utensilioCount);
    labelCantidad.textContent = 'Cantidad:';

    // clonar el input cantidad
    const firstInput = document.querySelector('#bloqueUtensilios input[type="number"]');
    const newInput = firstInput.cloneNode(true);
    newInput.id = 'cantidad' + utensilioCount;
    newInput.name = 'cantidad[]';
    newInput.value = ""; // limpiar valor

    // botón eliminar
    const btnRemove = document.createElement('button');
    btnRemove.type = 'button';
    btnRemove.textContent = 'Eliminar';
    btnRemove.classList.add('btn-remove');
    btnRemove.addEventListener('click', () => {
      div.remove();
      utensilioCount--; // restar al eliminar
    });

    // agregar todo al div
    div.appendChild(labelSelect);
    div.appendChild(newSelect);
    div.appendChild(labelCantidad);
    div.appendChild(newInput);
    div.appendChild(btnRemove);

    // meter el nuevo bloque dentro de bloqueUtensilios
    bloqueUtensilios.appendChild(div);
  });
});
