import {Component, EventEmitter, Input, Output} from '@angular/core';
import {PercentPipe} from '@angular/common';
import {Fighter} from '../../models/fighter.model';
import {FactionBadgePipe} from '../../pipes/faction-badge.pipe';

/**
 * Componente hijo que muestra la información de un combatiente.
 * Recibe sus datos del componente principal y le comunica las acciones realizadas.
 */
@Component({
  selector: 'app-fighter-card',
  standalone: true,
  imports: [PercentPipe, FactionBadgePipe],
  templateUrl: './fighter-card.component.html',
  styleUrl: './fighter-card.component.css',
})
export class FighterCardComponent {
  // Recibe los datos del combatiente desde el componente principal.
  @Input({required: true}) fighter!: Fighter;

  // Eventos que permiten comunicar al padre las acciones realizadas en la tarjeta.
  @Output() attack = new EventEmitter<number>();
  @Output() heal = new EventEmitter<number>();
  @Output() dismiss = new EventEmitter<number>();

  // Envía al padre el identificador del combatiente al pulsar el botón de atacar.
  onAttack(): void {
    this.attack.emit(this.fighter.id);
  }

  // Envía al padre el identificador del combatiente al pulsar el botón de curar.
  onHeal(): void {
    this.heal.emit(this.fighter.id);
  }

  // Envía al padre el identificador del combatiente al pulsar el botón de retirar.
  onDismiss(): void {
    this.dismiss.emit(this.fighter.id);
  }
}
