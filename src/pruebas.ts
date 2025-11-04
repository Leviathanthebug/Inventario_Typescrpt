import { 
  type Producto, 
  clasificarInventario, 
  agregarStock, 
  totalizarPorCategoria 
} from './inventario';

// Prueba de Tipos

// Creación Inventario
const inventarioInicial: Producto[] = [
  {
    id: 1,
    nombre: 'Laptop HP',
    categoria: 'Electrónica',
    precio: 1500,
    stock: 3,
    proveedor: 'HP Inc.'
  },
  {
    id: 2,
    nombre: 'Manzanas',
    categoria: 'Alimentos',
    precio: 2.5,
    stock: 15,
    proveedor: 'Frutas Frescas S.A.'
  },
  {
    id: 3,
    nombre: 'Camiseta Algodón',
    categoria: 'Textil',
    precio: 25,
    stock: 0,
    proveedor: 'Textiles Modernos'
  },
  {
    id: 4,
    nombre: 'Smartphone Samsung',
    categoria: 'Electrónica',
    precio: 800,
    stock: 8
  },
  {
    id: 5,
    nombre: 'Arroz Integral',
    categoria: 'Alimentos',
    precio: 3.2,
    stock: 4
  }
];

// Ejecución de Clasificación
console.log('=== PRUEBA DE CLASIFICACIÓN ===');
const productoParaClasificar = inventarioInicial[0];
const reporte = clasificarInventario(productoParaClasificar);
console.log('Reporte de Producto:', reporte);
console.log(`Producto: ${reporte.producto.nombre}, Estado: ${reporte.estado}`);

// Ejecución de Actualización
console.log('\n=== PRUEBA DE ACTUALIZACIÓN DE STOCK ===');
const productoOriginal = inventarioInicial[0];
console.log('Stock original:', productoOriginal.stock);
const productoActualizado = agregarStock(productoOriginal, 10);
console.log('Stock después de agregar 10 unidades:', productoActualizado.stock);

// Verificar inmutabilidad
console.log('¿Es el mismo objeto?', productoOriginal === productoActualizado);

// Ejecución de Totalización
console.log('\n=== PRUEBA DE TOTALIZACIÓN POR CATEGORÍA ===');
const totalElectronica = totalizarPorCategoria(inventarioInicial, 'Electrónica');
const totalAlimentos = totalizarPorCategoria(inventarioInicial, 'Alimentos');
const totalTextil = totalizarPorCategoria(inventarioInicial, 'Textil');

console.log('Valor total en Electrónica:', totalElectronica);
console.log('Valor total en Alimentos:', totalAlimentos);
console.log('Valor total en Textil:', totalTextil);

// Pruebas adicionales
console.log('\n=== PRUEBAS ADICIONALES ===');
console.log('Clasificación de todo el inventario:');
inventarioInicial.forEach(producto => {
  const reporte = clasificarInventario(producto);
  console.log(`${producto.nombre}: ${reporte.estado} (Stock: ${producto.stock})`);
});

export { inventarioInicial };