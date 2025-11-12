// Importa CommonModule que proporciona directivas comunes como *ngIf y *ngFor
import { CommonModule } from '@angular/common';
// Importa Component para definir un componente en Angular
import { Component } from '@angular/core';
// Importa RouterModule para poder usar funcionalidades de enrutamiento (como routerLink)
import { RouterModule } from '@angular/router';
// Importa el servicio del carrito que gestiona los productos agregados al carrito de compras
import { CarritoService } from '../../servicios/carrito.service';
// Importa el modelo Producto que define la estructura de un producto
import { Producto } from '../../modelos/producto.model';
// Importa el servicio de favoritos para gestionar los productos marcados como favoritos
import { FavoritosService } from '../../servicios/favoritos.service';
import { FormsModule } from '@angular/forms';

// Decorador @Component que define los metadatos del componente
@Component({
  // selector HTML que se usará para representar este componente
  selector: 'app-productos',

  // Define que este componente es standalone (no requiere un módulo Angular separado)
  standalone: true,

  // Módulos que se importan para usar dentro de este componente
  imports: [CommonModule, RouterModule, FormsModule],

  // Ruta al archivo HTML que define la vista del componente
  templateUrl: './productos.component.html',

  // Ruta al archivo CSS con los estilos específicos del componente
  styleUrls: ['./productos.component.css']
})

// Clase del componente ProductosComponent
export class ProductosComponent {
  textoFiltroActual: string = '';

  // Lista de productos que se mostrarán en la vista (debe completarse más abajo)
  Productos: Producto[] = [
    {
      id: 1,
      nombre: 'Honda tornado 300',
      descripcion: 'Una motocicleta multipropósito aventurera, lista tanto para los desplazamientos diarios como para las travesías fuera del pavimento. ',
      precio: 11890000,
      imagen:'/300ton.jpg',
      disponibilidad: true
    },
    {
      id: 2,
      nombre: 'Honda wave S',
      descripcion: 'Su motor 110cc refrigerado por aire te ofrece un andar suave y confortable, sumado a su bajo consumo de combustible..',
      precio: 3075800,
      imagen:'/wavelon.jpg',
      disponibilidad: true
    },
    {
      id: 3,
      nombre: 'cb300f twister',
      descripcion: 'Sus líneas deportivas hacen de este modelo un vehículo atractivo en imagen, con el espíritu de su antecesor, la CB250 Twister.',
      precio: 8346000,
      imagen:'/cb300.jpg',
      disponibilidad: true
    },
    {
      id: 4,
      nombre: 'Yamaha MT-09',
      descripcion: 'Es una motocicleta de calle "naked" conocida por su motor tricilíndrico de 890 cc, su manejo ágil y su diseño moderno..',
      precio: 22500000,
      imagen:'/mt-09.png',
      disponibilidad: true
    },
    {
      id: 5,
      nombre: 'Honda africa-twin',
      descripcion: 'Es una motocicleta aventurera de alto rendimiento, conocida por su capacidad todoterreno y su versatilidad para viajes de larga distancia.',
      precio: 23900000,
      imagen:'/africatwin.jpg',
      disponibilidad: true
    },
    {
      id: 6,
      nombre: 'Honda GLH',
      descripcion: 'La Honda GLH 150 2024 es una motocicleta urbana eficiente y confiable, perfecta para el uso diario. Con su motor de 150 cc y diseño cómodo, ofrece una conducción suave y económica para los desplazamientos en la ciudad.',
      precio: 4088200,
      imagen:'/glh1.png',
      disponibilidad: true
    },
    {
      id: 7,
      nombre: 'GS-1200',
      descripcion: 'Es una motocicleta de tipo maxi-trail muy reconocida por su versatilidad, robustez y capacidades tanto en carretera como fuera de ella.',
      precio: 27502700,
      imagen:'/gs1200.png',
      disponibilidad: true
    },
    {
      id: 8,
      nombre: 'Kawasaki H2R',
      descripcion: 'Es una motocicleta superdeportiva de cuatro tiempos sobrealimentada de la serie de motos deportivas Ninja fabricada por Kawasaki, que cuenta con un sobrealimentador centrífugo de velocidad variable.',
      precio: 55750300,
      imagen:'/h2r.webp',
      disponibilidad: true
    },
    {
      id: 9,
      nombre: 'BMW M 1000 RR',
      descripcion: 'Es una superbike homologada para calle pero pensada para pista, con mejoras aerodinámicas, motor potenciado y componentes de competición.',
      precio: 41780920,
      imagen:'/m1000rr.webp',
      disponibilidad: true
    },
    {
      id: 10,
      nombre: 'Ducati Multistrada V4 S',
      descripcion: 'Esta moto combina el confort del touring con el rendimiento deportivo de Ducati. Lleva un motor V4 derivado de MotoGP, suspensión electrónica y sistemas de asistencia únicos como radar delantero y trasero.',
      precio: 49600000,
      imagen:'/ducati.webp',
      disponibilidad: true
    },
    {
      id: 11,
      nombre: 'Aprilia RSV4 Factory 1100',
      descripcion: 'Una superbike italiana desarrollada directamente desde el mundo de MotoGP. Está diseñada para un rendimiento de pista superior, con electrónica de vanguardia.',
      precio: 28700000,
      imagen:'/rsv4.webp',
      disponibilidad: true
    },
    {
      id: 12,
      nombre: 'KTM 1290 Super Duke R EVO',
      descripcion: 'Esta motocicleta, con su nuevo diseño, bastidor y motor, consigue un equilibrio inigualable entre potencia brutal y agilidad implacable',
      precio: 24500000,
      imagen:'/ktm1290.jpg',
      disponibilidad: true
    },
  ];

  // Arreglo que contiene los productos que se muestran tras aplicar el filtro // Inicialmente contiene todos
  ProductosFiltrados: Producto[] = [...this.Productos];
  constructor(private CarritoService: CarritoService, private FavoritosService: FavoritosService) {}
  // Metodo para filtrar productos segund el texto que el usuario escribe en el filtro
  buscar(){
    // Pasa el texto del filtro a minusculas y elimina espacios al principio y al final
    const filtro = this.textoFiltroActual.toLowerCase().trim();
    if (!filtro) {
      // Si el filtro esta vacio, muestra todos los productos
      this.ProductosFiltrados = [...this.Productos];
    } else {
      // Si hay texto, filtra los productos cuyo nombre o descripcion contienen ese texto
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes(filtro) ||
        p.descripcion.toLowerCase().includes(filtro)
      );
    }
  }
    agregar(producto: Producto){
      this.CarritoService.agregarAlCarrito(producto);
      alert('Producto agregado al carrito');
    }

    agregarAFavoritos(producto: Producto) {
      //Llama al metodo del servicio para agregar el producto favoritos
      this.FavoritosService.agregarAFavoritos(producto);

      // Muestra un mensjae de confirmacion al usuario
      alert('Producto agregado a favoritos');
    }
    // Metodo para limpiar el filtro y mostrar nuevamente todos los productos 
    limpiarFiltro(){
      this.textoFiltroActual = ''; // Limpia el texto del filtro
      this.buscar(); // Actualiza la lista para mostrar todos los productos
    }
}
