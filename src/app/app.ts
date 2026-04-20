import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Animation } from './components/animation/animation';
import { Content } from './components/content/content';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Animation, Content, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
