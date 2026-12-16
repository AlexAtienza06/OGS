import {Pipe, PipeTransform} from '@angular/core';
import {Faction} from '../models/fighter.model';

/**
 * Pipe personalizado que transforma la facción del combatiente
 * en un texto identificativo acompañado de su emblema.
 */
@Pipe({
  name: 'factionBadge',
  standalone: true,
})
export class FactionBadgePipe implements PipeTransform {
  // Recibe la facción y devuelve su nombre acompañado del emblema correspondiente.
  transform(faction: Faction | null | undefined): string {
    // Si pertenece al bando de los dragones, muestra su emblema y nombre.
    if (faction === 'dragon') return '🐉 DRAGÓN ALFA';
    // Si pertenece al bando de los robots, muestra su emblema y nombre.
    if (faction === 'robot') return '🤖 ROBOT TITÁN';
    // Si no coincide con ninguna facción, devuelve una cadena vacía.
    return '';
  }
}
