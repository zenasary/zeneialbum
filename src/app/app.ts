/*
* File: app.ts
* Author: Saryeddine Zena
* Copyright: 2026, Saryeddine Zena
* Date: 2026-12-08
* Github: https://github.com/zenasary
* Licenc: MIT
*/

import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('zeneialbum');
}
