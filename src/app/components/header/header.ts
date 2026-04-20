import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgFor],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  sections = [
    { label: 'FILMS', fragment: 'films' },
    { label: 'TECHNOLOGY', fragment: 'technology' },
    { label: 'CAREERS', fragment: 'careers' },
    { label: 'MORE', fragment: 'more' },
  ];
}
