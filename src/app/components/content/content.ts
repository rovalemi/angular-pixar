import { NgSwitch, NgSwitchCase } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [NgSwitch, NgSwitchCase],
  templateUrl: './content.html',
  styleUrl: './content.css',
})
export class Content {
  @Input() section: 'films' | 'technology' | 'careers' | 'more' = 'films';
}
