import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface Paquete {
  icon: string;
  nombre: string;
  ruta: string;
  precio: number;
  features: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  paquetes: Paquete[] = [
    {
      icon: '📍',
      nombre: 'Tour Vilcashuamán',
      ruta: 'Ayacucho → Vilcashuamán',
      precio: 85,
      features: ['Transporte ida y vuelta', 'Guía turístico', 'Seguro de viaje']
    },
    {
      icon: '📍',
      nombre: 'Quinua / Pampa de Ayacucho',
      ruta: 'Ayacucho → Quinua',
      precio: 65,
      features: ['Bus panorámico', 'Entrada a monumentos', 'Refrigerio']
    },
    {
      icon: '📍',
      nombre: 'Ruinas de Wari',
      ruta: 'Ayacucho → Wari',
      precio: 55,
      features: ['Transporte', 'Guía especializado', 'Mapa turístico']
    },
    {
      icon: '📍',
      nombre: 'Huanta y Luricocha',
      ruta: 'Ayacucho → Huanta',
      precio: 75,
      features: ['Transporte', 'Almuerzo típico', 'Guía local']
    },
    {
      icon: '📍',
      nombre: 'Ayacucho – Huancayo',
      ruta: 'Ayacucho → Huancayo',
      precio: 140,
      features: ['Bus cama', 'Seguro de viaje', 'Asistencia 24h']
    },
    {
      icon: '📍',
      nombre: 'Tour Ayacucho Completo',
      ruta: 'Circuito completo Ayacucho',
      precio: 220,
      features: ['3 días / 2 noches', 'Hospedaje incluido', 'Guía + alimentación']
    }
  ];
}