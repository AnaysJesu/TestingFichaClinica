function obtenerDatos() {
    return JSON.parse(localStorage.getItem('fichasMedicas') || '[]');
}

document.getElementById('fichaForm').addEventListener('submit', function(e){
    e.preventDefault();
    
    let rut = document.getElementById('rut').value.trim();
    let nombres = document.getElementById('nombres').value.trim();
    let apellidos = document.getElementById('apellidos').value.trim();
    let direccion = document.getElementById('direccion').value.trim();
    let ciudad = document.getElementById('ciudad').value.trim();
    let telefono = document.getElementById('telefono').value.trim();
    let email = document.getElementById('email').value.trim();
    let fechaNacimiento = document.getElementById('fechaNacimiento').value;
    let estadoCivil = document.getElementById('estadoCivil').value;
    let comentarios = document.getElementById('comentarios').value.trim();
    
    let fichas = obtenerDatos();
    
    let existente = fichas.find(f => f.rut === rut);
    if(existente){
        if(!confirm('El registro ya existe. ¿Desea sobrescribirlo?')) return;
        fichas = fichas.filter(f => f.rut !== rut);
    }

    fichas.push({rut, nombres, apellidos, direccion, ciudad, telefono, email, fechaNacimiento, estadoCivil, comentarios});
    localStorage.setItem('fichasMedicas', JSON.stringify(fichas));
    alert('Registro guardado correctamente!');
    this.reset();
});

document.getElementById('limpiarBtn').addEventListener('click', function(){
    document.getElementById('fichaForm').reset();
});

document.getElementById('cerrarBtn').addEventListener('click', function(){
    if(confirm('¿Desea cerrar la ventana?')) window.close();
});

document.getElementById('buscarBtn').addEventListener('click', function(){
    let apellido = document.getElementById('buscarApellido').value.trim().toLowerCase();
    let fichas = obtenerDatos();
    let resultados = fichas.filter(f => f.apellidos.toLowerCase().includes(apellido));

    let contenedor = document.getElementById('resultados');
    contenedor.innerHTML = '';
    if(resultados.length === 0){
        contenedor.innerHTML = 'No se encontraron resultados';
        return;
    }

    resultados.forEach(f => {
        contenedor.innerHTML += `
            <div>
                <strong>${f.nombres} ${f.apellidos}</strong><br>
                Rut: ${f.rut}<br>
                Dirección: ${f.direccion}, ${f.ciudad}<br>
                Tel: ${f.telefono}, Email: ${f.email}<br>
                Fecha Nac: ${f.fechaNacimiento}, Estado Civil: ${f.estadoCivil}<br>
                Comentarios: ${f.comentarios}<br><hr>
            </div>
        `;
    });
});