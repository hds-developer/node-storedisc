
# Almacen de discos

Es un almacen de discos que permite realizar la administarción del stock de venta de una disquería virtual.
Permite realizar una consulta de del stock o de un disco en particular sin la necesidad de autenticación. Pero para almacenar un nuevo disco, o para editar los valores de un disco existente y/o para la eliminación de un disco se debe estar autenticado.



Esta API proporciona los end-points necesarios para llevar a cabo el CRUD, facilitando una gestión ágil de un inventario de discos.
## Funcionalidades

- **Agregar nuevos discos**: añade un nuevo disco de manera fácil y sencilla dentro del stock
- **Editar propiedades o características de un disco.**
- **Eliminar un disco**: edita una o varias propiedades de un disco seleccionado por su id..
- **Buscar un disco en particular**: realiza una búsqueda de un disco en particular, según su id.
- **Enlistar todo el catálogo de discos**: permite obtener toda la información de cada disco del catálogo.


## Referencia de la API
 
 
#### Obtener todos los discos

```http
  GET /api/discos
```

| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| - |- | - |


#### Obtener un disco

```http
  GET /api/discos/id
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `id`      | `string` | **Requerido**. id del disco a buscar |


#### Ediar un disco

```http
  PUT /api/discos/id
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `id`      | `string` | **Requerido**. id del disco a editar
| - |         object |**Objeto.** Objeto con los nuevos valores pasado por el body.  |


#### Crear un disco

```http
  POST /api/discos/crear
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
|-    | object | **Objeto**. objeto pasado por el body|

#### Eliminar un disco

```http
  DELETE /api/discos/id
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `id`      | `string` | **Requerido**. id del disco a eliminar. |

#### Autenticarse

```http
  POST /api/login
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
|     | `object` | **Objeto**. Objeto pasado por el body. |



# Ejemplo de uso

#### Para loguearse
```javascript
{
    "email": "test@gmail.com",
    "password": "123456",
}

200 "Ok" 
401 "error" Unauthorized.
403 "error" Authorized denegada.
```

#### Para almacenar un nuevo disco
```javascript
{
    "nombre": "Iron Maiden",
    "titulo": "Fear of the dark",
    "genero": "Heavy metal",
    "anio": 1992,
    "cant": 3,
    "precio": 15.150,00 
}

200 "Ok" 
400 "error" Bad request.
500 "error" Internal server error.
```

## Tecnologías

**Back:** Node y Express.

**Base de datos**: firebase. 


## Authors

- [Hugo Daniel Sancima](https://www.linkedin.com/in/hugo-sancima-webdev/)

