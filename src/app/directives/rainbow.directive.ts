import { Directive, HostBinding, HostListener, signal } from '@angular/core';

@Directive({
  selector: 'input[appRainbow]',
  standalone: true,
  host: {}
})

export class RainbowDirective{
  couleur  = signal("#0000000");

  @HostBinding("style.color")
  get textColor(){
    return this.couleur();
  }

  @HostBinding("style.borderColor")
  get borderColor(){
    return this.couleur();
  }

  @HostListener("keyup")
  changerCouleur(){
      const randomColor = '#'+ Math.floor(Math.random()*16777216).toString(16).padStart(6,'0')
      this.couleur.set(randomColor);
    }

  
}

