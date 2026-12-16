import {Component, computed, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Fighter} from '../models/fighter.model';
import {FighterCardComponent} from './fighter-card/fighter-card.component';

/**
 * Componente principal de la Arena de Escuadrones.
 * Se encarga de gestionar los combatientes, controlar sus acciones
 * y calcular los resultados generales de la batalla.
 */
@Component({
  selector: 'app-challenge',
  standalone: true,
  imports: [RouterLink, FighterCardComponent],
  templateUrl: './challenge.component.html',
  styleUrl: './challenge.component.css',
})
export class ChallengeComponent {
  // Lista con los cuatro combatientes que aparecen al iniciar la batalla.
  readonly initialFighters: Fighter[] = [
    {
      id: 1,
      name: 'Ignis el Temible',
      faction: 'dragon',
      health: 120,
      maxHealth: 120,
      attackPower: 35,
      status: 'listo',
      victories: 4,
      registeredAt: new Date(),
    },
    {
      id: 2,
      name: 'Mecha-Titan v4',
      faction: 'robot',
      health: 150,
      maxHealth: 150,
      attackPower: 30,
      status: 'listo',
      victories: 6,
      registeredAt: new Date(),
    },
    {
      id: 3,
      name: 'Draco del Abismo',
      faction: 'dragon',
      health: 90,
      maxHealth: 90,
      attackPower: 45,
      status: 'listo',
      victories: 2,
      registeredAt: new Date(),
    },
    {
      id: 4,
      name: 'Cyber-Drone Z',
      faction: 'robot',
      health: 80,
      maxHealth: 80,
      attackPower: 25,
      status: 'listo',
      victories: 1,
      registeredAt: new Date(),
    },
  ];
  // Signal que almacena la lista de combatientes y permite actualizarla de forma reactiva.
  readonly fighters = signal<Fighter[]>(this.copyInitialFighters());

  // Calcula los puntos de vida que tienen en total todos los dragones.
  readonly dragonHealth = computed(() =>
    this.fighters()
      .filter(fighter => fighter.faction === 'dragon')
      .reduce((total, fighter) => total + fighter.health, 0),
  );

  // Calcula los puntos de vida que tienen en total todos los robots.
  readonly robotHealth = computed(() =>
    this.fighters()
      .filter(fighter => fighter.faction === 'robot')
      .reduce((total, fighter) => total + fighter.health, 0),
  );

  // Compara la salud total de ambos bandos para indicar quién domina la batalla.
  readonly dominance = computed(() => {
    if (this.fighters().length === 0) return '';
    if (this.dragonHealth() === this.robotHealth()) {
      return '¡Empate épico!';
    }
    return this.dragonHealth() > this.robotHealth()
      ? '🏆 Dominan los Dragones 🐉'
      : '🏆 Dominan los Robots 🤖';
  });

  // Comprueba que haya combatientes en la arena y que todos estén derrotados.
  readonly allDefeated = computed(() =>
    this.fighters().length > 0 &&
    this.fighters().every(fighter => fighter.status === 'derrotado')
  );

  // Resta 15 puntos de vida al combatiente seleccionado.
  attack(id: number): void {
    this.fighters.update(current => current.map((fighter): Fighter => {
      // Si no es el combatiente seleccionado o ya está derrotado, no se modifica.
      if (fighter.id !== id || fighter.status === 'derrotado') return fighter;
      // Math.max evita que los puntos de vida puedan bajar de cero.
      const health = Math.max(0, fighter.health - 15);
      // Se crea una copia del combatiente con la nueva salud y su estado actualizado.
      return {...fighter, health, status: health === 0 ? 'derrotado' : 'herido'};
    }));
  }

  // Recupera 10 puntos de vida al combatiente seleccionado.
  heal(id: number): void {
    this.fighters.update(current => current.map((fighter): Fighter => {
      // Si el identificador no coincide, se mantiene el combatiente sin cambios.
      if (fighter.id !== id) return fighter;
      // Math.min evita que la salud supere el máximo permitido.
      const health = Math.min(fighter.maxHealth, fighter.health + 10);
      // Si alcanza su salud máxima vuelve a estar listo; si no, permanece herido.
      return {...fighter, health, status: health === fighter.maxHealth ? 'listo' : 'herido'};
    }));
  }

  // Retira al combatiente seleccionado eliminándolo de la lista.
  dismiss(id: number): void {
    this.fighters.update(current => current.filter(fighter => fighter.id !== id));
  }

  // Devuelve la arena a su estado inicial, recuperando todos los combatientes.
  resetBattle(): void {
    this.fighters.set(this.copyInitialFighters());
  }

  // Crea una copia de los datos iniciales para evitar modificar la lista original.
  private copyInitialFighters() {
    return this.initialFighters.map(fighter => ({...fighter}));
  }
}
