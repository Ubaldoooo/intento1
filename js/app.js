document.addEventListener('DOMContentLoaded', () => {
    const noticiasContenedor = document.getElementById('noticias-contenedor');

    const cargarNoticias = async () => {
        try {
            const response = await fetch('data/noticias.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const noticias = await response.json();
            mostrarNoticias(noticias);
        } catch (error) {
            console.error('Error al cargar el archivo de noticias:', error);
            noticiasContenedor.innerHTML = '<p>Error al cargar las noticias. Intente de nuevo más tarde.</p>';
        }
    };

    const mostrarNoticias = (noticias) => {
        if (noticias.length === 0) {
            noticiasContenedor.innerHTML = '<p>No hay noticias para mostrar.</p>';
            return;
        }

        noticiasContenedor.innerHTML = ''; // Limpiar contenedor
        noticias.forEach(noticia => {
            const noticiaElement = document.createElement('article');
            noticiaElement.classList.add('noticia-card');

            const imagen = document.createElement('img');
            imagen.src = noticia.imagen;
            imagen.alt = `Imagen de la noticia: ${noticia.titulo}`;

            const contenido = document.createElement('div');
            contenido.classList.add('noticia-content');

            const titulo = document.createElement('h3');
            titulo.textContent = noticia.titulo;

            const fecha = document.createElement('p');
            fecha.classList.add('fecha');
            // Aseguramos que la fecha se interprete correctamente
            const [year, month, day] = noticia.fecha.split('-');
            const dateObj = new Date(year, month - 1, day);
            fecha.textContent = dateObj.toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });

            const descripcion = document.createElement('p');
            descripcion.textContent = noticia.descripcion;

            contenido.appendChild(titulo);
            contenido.appendChild(fecha);
            contenido.appendChild(descripcion);

            noticiaElement.appendChild(imagen);
            noticiaElement.appendChild(contenido);

            noticiasContenedor.appendChild(noticiaElement);
        });
    };

    cargarNoticias();
});
