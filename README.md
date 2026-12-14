Proyecto Backend

Autor: Eduardo Tellez

Para instalar la api hay que seguir los siguientes pasos, donde deberán instalar algunos programas indispensables:

1. Necesitas instalar Node.js (Este es el motor que ejecuta React y es obligatorio). 
-Para ello entra a la página nodejs.org y descarga la versión LTS (esta es la versión más estable) según tu sistema operativo.
-Abre el instalador y presiona siguiente dejando todo en predeterminado hasta finalizar la instalación.
2. Necesitas Visual Studio Code
-Para ello entra a la página code.visualstudio.com y descarga el instalador para Windows
-Abre el instalador y presiona siguiente dejando todo en predeterminado hasta finalizar la instalación.
3. Descarga el proyecto desde GitHub.
-Ve al enlace https://github.com/EduardoTellezP/App-consulta-de-productos haz click en el botón verde y selecciona DOWNLOAD ZIP
-Selecciona una carpeta donde deseas que se descomprima y descomprímelo (Extraer todo)
4. Abre el archivo
-Abre Visual Studio Code y, en la parte superior izquierda selecciona Archivo y luego Abrir carpeta.
-Selecciona el proyecto que descomprimiste previamente y si aparece una alerta “Do you trust the authors” pon sí.
5. Instalar la APP.
-Dentro de Visual Code, abre la terminal desde al panel superior y escribe el comando “npm install”. Acá estarás instalando las librerías de React y Vite.
6. Ejecuta la api
-Para ejecutar la api debes ingresar el comando "npm start" para dar inicio; te aparecera un mensaje se nodemon que indica servidor "corriendo en http://localhost:3000"
-Desde alli puedes consultar la lista de productos de una base de datos adjunta.
7. Para realizar consultas y puebas CRUD, utilizaremos una herramienta externa compatilble con VisualStudioCode que es postman. se puede descargar desde el apartadeo de extenciones de VisualStudio Code pero para utilizarla hay que crear una cuenta usuario; desde alli realizaremos las solicitudes para comprobar la api.

Utilizando las herramientas y conocimientos adquiridos, diseñe una api que permite realizar operaciones CRUD con formato JSON. La api cuenta con la capacidad de validar las consultas y dar respuesta segun los parametros establecidos, que en este caso es corroborar nombre, categoria y precio con sus respectivos formatos (String o numero).
Las respuestas listadas son
-Codigo 200 para solicitudes completadas correctamente.
-Codigo 201 para creacion de articulos exitosa.
-Codigo 400 para datos incorrectos.
-codigo 404 para productos no encontrados.
-El nombre es obligatorio y debe ser texto.
-El precio es obligatorio y debe ser un número.
-La categoría es obligatoria y debe ser texto.

Ejemplos 

-get:
http://localhost:3000/api/productos/99
{"mensaje":"Producto no encontrado"}
como no tememos en item id:99 envia el mensaje de Producto no encontrado

-post:
agregamos un nuevo producto
http://localhost:3000/api/productos
{ 
    "nombre": "Galleta de avena sabor alien",
    "precio": 500,
    "categoria": "Cereales"
}
respuesta:
{"id":7,"nombre":"Galleta de avena sabor alien","precio":500,"categoria":"Cereales"}
con estatus 201.

-put:
actualizamos el precio de las galletas sabor alien
{ 
    "nombre": "Galleta de avena sabor alien",
    "precio": 1000,
    "categoria": "Cereales"
}
respuesta:
{"id":7,"nombre":"Galleta de avena sabor alien","precio":1000,"categoria":"Cereales"}
con estatus 200.

-delete:
borraremos las galletas sabor alien
http://localhost:3000/api/productos/7
no se añade nada en el cuerpo, sale exitoso al arrojar estatus 200 mas el mensaje
{"mensaje":"Producto eliminado correctamente"}
