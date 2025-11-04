//Modelado de Datos

// Tipo de Unión Literal para categorías
type Categoria = 'Electrónica' | 'Alimentos' | 'Textil';

// Interface Producto
export interface Producto {
  id: number;
  nombre: string;
  categoria: Categoria;
  precio: number;
  stock: number;
  proveedor?: string;
}

// Type Alias EstadoInventario
export type EstadoInventario = 'Disponible' | 'Bajo Stock' | 'Agotado';

// Interface ReporteProducto
export interface ReporteProducto {
  producto: Producto;
  estado: EstadoInventario;
}

//Tipado Estricto de Funciones

// Función clasificarInventario
export function  clasificarInventario(producto: Producto): ReporteProducto {
  let estado: EstadoInventario;
  
  if (producto.stock === 0) {
    estado = 'Agotado';
  } else if (producto.stock <= 5) {
    estado = 'Bajo Stock';
  } else {
    estado = 'Disponible';
  }
  
  return {
    producto,
    estado
  };
}

// Función agregarStock
export function agregarStock(producto: Producto, cantidad: number): Producto {
  return {
    ...producto,
    stock: producto.stock + cantidad
  };
}

// Función totalizarPorCategoria
export function totalizarPorCategoria(
  inventario: Producto[], 
  categoria: Categoria
): number {
  return inventario
    .filter(producto => producto.categoria === categoria)
    .reduce((total, producto) => total + (producto.precio * producto.stock), 0);
}