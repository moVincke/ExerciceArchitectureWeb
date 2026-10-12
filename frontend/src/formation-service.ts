import {computed, Service, signal} from '@angular/core';
import {Formation} from './model/Formation';

@Service()
export class FormationService {

  formations = signal<Formation[]>([
    {
      id: "184ecf8e-43c9-4f74-9281-7c67b6d69b32",
      title: 'Formation Angular',
      description: "Cette formation vous permettra de découvrir le framework Angular et de créer des applications web modernes et performantes. Vous apprendrez à utiliser les composants, les services, les directives et les pipes pour construire des interfaces utilisateur interactives et réactives. Vous découvrirez également comment gérer l'état de votre application avec RxJS et comment communiquer avec des API RESTful. À la fin de cette formation, vous serez capable de développer des applications web complètes avec Angular.",
      location: 'Bruxelles',
      date: new Date(2026, 10, 12),
      tags: ['Angular', 'TypeScript', 'RxJS', 'RESTful API']
    },
    {
      id: "232ea0dc-a5ee-4708-9203-bd91e7937320",
      title: 'Formation React',
      description: "Cette formation vous permettra de découvrir le framework React et de créer des applications web modernes et performantes. Vous apprendrez à utiliser les composants, les hooks, les contextes et les routers pour construire des interfaces utilisateur interactives et réactives. Vous découvrirez également comment gérer l'état de votre application avec Redux et comment communiquer avec des API RESTful. À la fin de cette formation, vous serez capable de développer des applications web complètes avec React.",
      location: 'Louvain-la-Neuve',
      date: new Date(2026, 11, 3),
      tags: ['React', 'JavaScript', 'Redux', 'RESTful API']
    },
    {
      id: "f3e1c8b4-5d6a-4f9e-8c2b-1e2f3d4e5f6a",
      title: 'Formation Vue.js',
      description: "Cette formation vous permettra de découvrir le framework Vue.js et de créer des applications web modernes et performantes. Vous apprendrez à utiliser les composants, les directives, les filtres et les mixins pour construire des interfaces utilisateur interactives et réactives. Vous découvrirez également comment gérer l'état de votre application avec Vuex et comment communiquer avec des API RESTful. À la fin de cette formation, vous serez capable de développer des applications web complètes avec Vue.js.",
      location: 'Liège',
      date: new Date(2027, 0, 20),
      tags: ['Vue.js', 'JavaScript', 'Vuex', 'RESTful API']
    }
  ]);

  private formationCount = computed(() => this.formations().length);

  getFormations() {
    return this.formations.asReadonly();
  }

  countFormations() {
    return this.formationCount;
  }

  getFormation(id: string): Formation | undefined {
    return this.formations().find(formation => formation.id === id);
  }

  create(formation: Formation) {
    this.formations.update(formations => [...formations, formation]);
  }

}
