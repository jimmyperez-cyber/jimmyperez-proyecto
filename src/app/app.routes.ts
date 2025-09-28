import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Contacto } from './components/contacto/contacto';
import { Servicios } from './components/servicios/servicios';
import { Component } from '@angular/core';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'INICIO' },
  { path: 'servicios', component: Servicios, title: 'SERVICIOS' },
  { path: 'contacto', component: Contacto, title: 'CONTACTO' },
  { path: '**', redirectTo: '' } // rutas inválidas redirigen a inicio
];
