/*
* File: album-component.ts
* Author: Saryeddine Zena
* Copyright: 2026, Saryeddine Zena
* Date: 2026-12-08
* Github: https://github.com/zenasary
* Licenc: MIT
*/


import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-album-component',
  styleUrl: './album-component.css',
  templateUrl: './album-component.html',
})
export class AlbumComponent {
  albumok = [
    { eloado: 'Pink Floyd', cim: 'The Dark Side of the Moon', ev: 1973, mufaj: 'Progressive Rock', hossz: 43 },
    { eloado: 'Michael Jackson', cim: 'Thriller', ev: 1982, mufaj: 'Pop', hossz: 42 },
    { eloado: 'Miles Davis', cim: 'Kind of Blue', ev: 1959, mufaj: 'Jazz', hossz: 45 },
    { eloado: 'The Beatles', cim: 'Abbey Road', ev: 1969, mufaj: 'Rock', hossz: 47 },
    { eloado: 'Queen', cim: 'A Night at the Opera', ev: 1975, mufaj: 'Rock', hossz: 43 },
    { eloado: 'Adele', cim: '21', ev: 2011, mufaj: 'Pop', hossz: 48 },
    { eloado: 'Kendrick Lamar', cim: 'To Pimp a Butterfly', ev: 2015, mufaj: 'Hip Hop', hossz: 79 },
    { eloado: 'Led Zeppelin', cim: 'Led Zeppelin IV', ev: 1971, mufaj: 'Hard Rock', hossz: 42 }
  ];

  osszesHossz() {
    let osszeg = 0;
    for (let album of this.albumok) {
      osszeg = osszeg + album.hossz;
    }
    return osszeg;
  }
}
