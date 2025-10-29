export interface Unidad {
  id?: string;
  linea: number;
  conductor: {
    dni: string;
    nombresApellidos: string;
    licencia: string;
    telefono: string;
    correo: string;
    contrasena: string;
  };
  unidad: {
    placa: string;
    marcaModelo: string;
    categoria: string;
    capacidad: number;
    estadoLegal: string;
  };
  cobrador?: {
    dni: string;
    nombresApellidos: string;
    telefono: string;
  };
}
