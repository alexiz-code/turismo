import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface StatCard {
  icon: string;
  label: string;
  value: string;
  sub: string;
}

export interface Salida {
  destino: string;
  fecha: string;
  asientos: string;
  estado: string;
  estadoClass: string;
}

export interface Reserva {
  pasajero: string;
  paquete: string;
  asiento: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  stats: StatCard[] = [
    { icon: '🪑', label: 'Asientos Disponibles', value: '38', sub: 'De 45 asientos totales' },
    { icon: '💰', label: 'Ventas del Mes', value: 'S/ 12,450', sub: '+18% respecto al mes anterior' },
    { icon: '👥', label: 'Pasajeros Registrados', value: '87', sub: 'Este mes: 24 nuevos' },
    { icon: '🗺️', label: 'Paquetes Activos', value: '6', sub: '4 destinos locales, 2 nacionales' }
  ];

  salidas: Salida[] = [
    { destino: 'Vilcashuamán', fecha: '20/03/2026', asientos: '18/25', estado: 'Activo', estadoClass: 'badge-green' },
    { destino: 'Quinua – Pampa de Ayacucho', fecha: '22/03/2026', asientos: '12/20', estado: 'Activo', estadoClass: 'badge-green' },
    { destino: 'Huancayo', fecha: '25/03/2026', asientos: '5/25', estado: 'Pendiente', estadoClass: 'badge-orange' },
    { destino: 'Wari – Ruinas', fecha: '28/03/2026', asientos: '0/20', estado: 'Activo', estadoClass: 'badge-green' }
  ];

  reservas: Reserva[] = [
    { pasajero: 'María López', paquete: 'Vilcashuamán', asiento: 'A3' },
    { pasajero: 'Carlos Quispe', paquete: 'Quinua', asiento: 'B2' },
    { pasajero: 'Ana Flores', paquete: 'Wari', asiento: 'A1' }
  ];
}