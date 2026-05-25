# React vs Vue

## Q1: Une fichier `.vue` a 3 sections separees (`script`, `template`, `style`). Un fichier `.tsx` melange tout. Quels sont les avantages et inconvenients de chaque approche ?

Dans Vue, un fichier `.vue` separe souvent le code en trois parties :

- `<script>` pour la logique JavaScript/TypeScript
- `<template>` pour le HTML
- `<style>` pour le CSS

Avantages de Vue :

- C'est tres clair pour debuter, car chaque partie a sa place.
- On retrouve vite ou modifier la logique, l'affichage ou le style.
- Le template ressemble beaucoup a du HTML normal.

Inconvenients de Vue :

- Quand un composant devient tres grand, il faut parfois monter et descendre dans le fichier pour suivre une meme fonctionnalite.
- La logique et l'affichage sont separes meme quand ils travaillent ensemble.

Dans React avec `.tsx`, on ecrit souvent la logique et le JSX dans le meme bloc de code.

Avantages de React :

- La logique et l'affichage d'une fonctionnalite peuvent etre tres proches.
- C'est pratique pour creer des composants dynamiques avec beaucoup de conditions ou de calculs.
- TypeScript fonctionne directement avec le JSX.

Inconvenients de React :

- Pour un debutant, le fichier peut sembler plus melange.
- Le JSX ressemble a du HTML, mais ce n'est pas exactement du HTML.
- Le style est souvent gere ailleurs ou avec des objets/classes, donc l'organisation depend beaucoup du projet.

## Q2: En React, un input a besoin de `useState` + `value` + `onChange`. En Vue, `v-model` fait tout en 1. Pourquoi React n'offre pas de two-way binding natif ?

React prefere un flux de donnees dans un seul sens : l'etat va vers l'interface.

Avec React, on ecrit :

- `useState` pour stocker la valeur
- `value` pour afficher cette valeur dans l'input
- `onChange` pour modifier l'etat quand l'utilisateur tape

C'est plus long, mais c'est tres explicite. On voit exactement quand la valeur change et quelle fonction la modifie.

Vue propose `v-model`, qui fait automatiquement le lien entre l'input et la variable. C'est plus court et tres pratique pour les formulaires.

React n'a pas choisi le two-way binding natif parce qu'il veut garder les changements de donnees previsibles. Si tout est explicite, il est plus facile de comprendre, deboguer et tester une application complexe.

Donc :

- Vue privilegie la simplicite et la rapidite avec `v-model`.
- React privilegie le controle explicite avec `value` et `onChange`.

## Q3: En React, `tasks.push(data)` est interdit a cause de l'immutabilite. En Vue, `tasks.value.push(data)` fonctionne. Explique pourquoi avec le mot "Proxy".

En React, il ne faut pas modifier directement un tableau d'etat avec `push`.

Exemple interdit :

```tsx
tasks.push(data)
```

React detecte souvent les changements en comparant les references. Si on modifie le meme tableau, la reference reste la meme. React peut donc ne pas comprendre que quelque chose a change.

En React, on cree plutot un nouveau tableau :

```tsx
setTasks([...tasks, data])
```

Comme le tableau est nouveau, React voit clairement le changement.

En Vue, la reactivite fonctionne differemment. Vue utilise un systeme base sur `Proxy`.

Un `Proxy` est comme une couche autour de l'objet ou du tableau. Cette couche observe les lectures et les modifications. Quand on fait :

```ts
tasks.value.push(data)
```

Vue peut intercepter cette modification grace au `Proxy`. Il sait que le tableau a change et peut mettre a jour l'interface.

Donc :

- React demande l'immutabilite pour detecter les changements proprement.
- Vue utilise un `Proxy` pour observer les modifications directes.

## Q4: React utilise `useEffect(fn, [])` pour le montage. Vue utilise `onMounted(fn)`. Lequel est plus lisible ? Pourquoi React a choisi un tableau de dependances ?

Pour le montage simple, Vue est souvent plus lisible :

```ts
onMounted(() => {
  // code au montage
})
```

Le nom `onMounted` dit directement ce qui se passe : le code s'execute quand le composant est monte.

En React, on ecrit :

```tsx
useEffect(() => {
  // code au montage
}, [])
```

Pour un debutant, le tableau vide `[]` est moins clair. Il faut savoir qu'un tableau vide signifie : executer l'effet une seule fois apres le premier affichage.

React a choisi le tableau de dependances parce que `useEffect` ne sert pas seulement au montage. Il sert aussi a executer du code quand certaines valeurs changent.

Exemple :

```tsx
useEffect(() => {
  // code execute quand userId change
}, [userId])
```

Le tableau de dependances permet donc de dire a React : "relance cet effet seulement quand ces valeurs changent".

Conclusion :

- Vue est plus lisible pour le cas du montage simple.
- React est plus general, car `useEffect` peut gerer le montage, les mises a jour et le nettoyage avec une seule API.

## Q5: React passe des FONCTIONS comme props (`onDelete={fn}`). Vue emet des EVENEMENTS (`@delete`). Quelle approche est plus proche du HTML natif ? Pourquoi ?

L'approche de Vue est plus proche du HTML natif.

En HTML, on ecoute deja des evenements :

```html
<button onclick="...">Supprimer</button>
```

En Vue, on ecrit aussi une ecoute d'evenement :

```vue
<TodoItem @delete="deleteTask" />
```

Le composant enfant dit : "un evenement delete s'est produit". Le parent decide quoi faire avec cet evenement.

En React, on passe plutot une fonction au composant enfant :

```tsx
<TodoItem onDelete={deleteTask} />
```

Cela marche tres bien, mais c'est plus proche de JavaScript que du HTML. Le parent donne directement une fonction a appeler.

Donc :

- Vue ressemble plus au fonctionnement natif du HTML avec des evenements.
- React ressemble plus a une communication directe par fonctions JavaScript.

## Q6: En React, si on oublie de passer `onDelete` comme prop, l'application plante au clic. En Vue, si on oublie `@delete`, que se passe-t-il ? Est-ce mieux ou pire ?

En Vue, si le composant enfant emet un evenement `delete`, mais que le parent n'a pas mis `@delete`, l'evenement est simplement ignore.

Exemple :

```vue
<TodoItem :task="task" />
```

Si `TodoItem` fait :

```ts
emit('delete', task.id)
```

mais que le parent n'ecoute pas `@delete`, rien ne se passe. L'application ne plante pas.

C'est mieux parce que l'interface reste stable. Une erreur d'oubli ne casse pas toute l'application au moment du clic.

Mais c'est aussi parfois pire, car l'erreur peut etre plus difficile a voir. Le bouton ne fait rien, et il faut comprendre que le parent a oublie d'ecouter l'evenement.

Conclusion :

- Vue est plus tolerant : l'evenement non ecoute est ignore.
- React est plus strict : si on appelle une fonction manquante, cela peut provoquer une erreur.
- Vue est agreable pour eviter les crashs, mais React peut aider a detecter plus vite certaines erreurs.

## Q7: React Router utilise `useParams()` + `useNavigate()` (2 hooks). Vue Router utilise `useRoute()` + `useRouter()` (2 hooks aussi). La logique est-elle vraiment differente ou seulement les noms ?

La logique est tres proche. Dans les deux cas, on a besoin de deux choses :

- lire les informations de la route actuelle
- changer de page avec du code

En React Router :

- `useParams()` sert a lire les parametres de l'URL, comme `id`.
- `useNavigate()` sert a naviguer vers une autre page.

En Vue Router :

- `useRoute()` donne acces a toute la route actuelle, y compris `route.params.id`.
- `useRouter()` donne acces au router, par exemple `router.push('/')`.

Donc ce n'est pas une grande difference de logique. C'est surtout une difference de noms et d'organisation.

React separe directement les parametres et la navigation avec deux hooks tres specialises. Vue donne un objet `route` pour lire la route actuelle, et un objet `router` pour agir sur la navigation.

## Q8: En React, les routes sont definies DANS le JSX. En Vue, elles sont dans un fichier de configuration separe (`router/index.ts`). Quel est l'avantage de la separation de Vue ?

L'avantage principal est que les routes sont centralisees dans un seul fichier.

Avec Vue, dans `router/index.ts`, on peut voir rapidement toutes les pages de l'application :

- la page d'accueil
- la page about
- la page detail d'une tache
- les chemins comme `/`, `/about`, `/tasks/:id`

C'est pratique parce que la structure de navigation est separee de l'interface visuelle.

Cela rend le projet plus organise :

- `App.vue` peut rester concentre sur le layout general.
- Les composants restent concentres sur l'affichage.
- Le fichier router reste concentre sur les URLs et les pages.

En React, definir les routes dans le JSX peut etre pratique, car tout est visible dans le composant. Mais si l'application grandit, le JSX peut devenir plus charge.

Conclusion :

- Vue rend la navigation plus facile a retrouver dans un fichier dedie.
- React garde souvent les routes proches de l'interface.
- La separation de Vue aide surtout quand le projet devient plus grand.

## Q9: Redux Toolkit demande `createSlice` + `configureStore` + `Provider` + `useSelector` + `useDispatch`. Pinia demande `defineStore` + `useTaskStore()`. Compte les concepts a apprendre pour chaque. Lequel est plus simple pour un debutant ?

Avec Redux Toolkit, il faut comprendre plusieurs concepts :

- `createSlice` pour creer les actions et les reducers
- `configureStore` pour creer le store global
- `Provider` pour donner le store a toute l'application
- `useSelector` pour lire les donnees du store
- `useDispatch` pour envoyer des actions

Cela fait environ 5 concepts importants a apprendre.

Avec Pinia, il faut surtout comprendre :

- `defineStore` pour creer le store
- `useTaskStore()` pour utiliser le store dans un composant

Cela fait environ 2 concepts principaux.

Pour un debutant, Pinia est donc souvent plus simple. On cree un store, puis on l'utilise directement comme un objet avec des donnees et des fonctions.

Redux Toolkit est tres puissant, mais il demande plus de vocabulaire au debut.

## Q10: Dans Redux on ecrit `dispatch(addTask(title))`. Dans Pinia on ecrit `store.addTask(title)`. Lequel est plus intuitif ? Redux a-t-il un avantage que Pinia n'a pas ?

Pour un debutant, Pinia est souvent plus intuitif :

```ts
store.addTask(title)
```

On a l'impression d'appeler une methode normale sur un objet. C'est proche de JavaScript classique.

Redux est moins direct :

```ts
dispatch(addTask(title))
```

Il faut comprendre que `addTask(title)` cree une action, puis que `dispatch` envoie cette action au store. C'est plus abstrait.

Mais Redux a aussi un avantage important : son architecture est tres stricte et tres previsible. Avec les DevTools Redux, on peut souvent faire du time-travel debugging. Cela veut dire qu'on peut voir l'historique des actions et revenir en arriere dans l'etat de l'application.

C'est tres utile dans les grandes applications, car on peut comprendre exactement quelle action a change quelles donnees.

Conclusion :

- Pinia est plus intuitif pour commencer.
- Redux demande plus d'apprentissage, mais il offre un excellent controle et de tres bons outils de debogage.

## Tableau comparatif React / Vue 3

| Concept | React | Vue 3 |
|---|---|---|
| Local state | `const [x, setX] = useState(0)` | `const x = ref(0)` |
| Two-way binding | `value={x} onChange={e => set(e.target.value)}` | `v-model="x"` |
| Fetch on mount | `useEffect(() => { fetch()... }, [])` | `onMounted(() => { fetch()... })` |
| Add to state | `setItems(prev => [...prev, data])` | `items.value.push(data)` |
| Template loop | `items.map(i => <li key={i.id}>...</li>)` | `<li v-for="i in items" :key="i.id">...</li>` |
| Conditional | `{ condition && <div>...</div> }` | `<div v-if="condition">...</div>` |
| Event | `onClick={handler}` | `@click="handler"` |
| Child props | `<Child name={x} />` | `<Child :name="x" />` |
| Parent callback | `<Child onDelete={handler} />` | `<Child @delete="handler" />` |
| Router link | `<Link to='/x'>Lien</Link>` | `<RouterLink to="/x">Lien</RouterLink>` |
| URL params | `const { id } = useParams()` | `const route = useRoute(); const id = route.params.id` |
| Navigate | `const nav = useNavigate(); nav('/')` | `const router = useRouter(); router.push('/')` |
| Global state | `createSlice + useSelector + dispatch` | `defineStore + useTaskStore()` |
| Call action | `dispatch(addTask(title))` | `store.addTask(title)` |
| Isolated style | `CSS Modules / .module.css` | `<style scoped>` |

## Q11: Quels concepts sont IDENTIQUES entre React et Vue, avec seulement des noms differents ? Lesquels sont FONDAMENTALEMENT differents ?

Plusieurs concepts sont presque identiques dans l'idee :

- Le state local existe dans les deux frameworks.
- Les props existent dans les deux.
- Les evenements existent dans les deux.
- Les routes existent dans les deux.
- Les parametres d'URL existent dans les deux.
- La navigation par code existe dans les deux.
- Le state global existe dans les deux.

Souvent, ce sont surtout les noms et la syntaxe qui changent. Par exemple, React dit `useNavigate`, Vue dit `useRouter`. React dit `useParams`, Vue utilise `useRoute`.

Les differences plus fondamentales sont :

- React utilise JSX, donc l'affichage est ecrit comme du JavaScript.
- Vue utilise un template, donc l'affichage ressemble plus a du HTML.
- React demande souvent l'immutabilite pour modifier le state.
- Vue accepte les mutations directes grace a son systeme reactif avec `Proxy`.
- React passe souvent des fonctions en props.
- Vue prefere emettre des evenements avec `emit`.
- React rend les formulaires explicites avec `value` et `onChange`.
- Vue simplifie les formulaires avec `v-model`.

Donc, la logique generale d'une application est proche, mais la philosophie est differente : React est plus JavaScript explicite, Vue est plus organise autour du HTML reactif.

## Q12: Vue a `v-model` et les mutations directes (`push`, `splice`). React demande l'immutabilite et `onChange` explicite. Quel framework est plus "magique" ? Est-ce un avantage ou un inconvenient ?

Vue est plus "magique" que React.

Avec Vue, beaucoup de choses sont automatisees :

- `v-model` connecte automatiquement un input a une variable.
- `items.value.push(data)` met a jour l'interface.
- Le systeme de reactivite detecte les changements avec des `Proxy`.

Pour un debutant, c'est un avantage. On ecrit moins de code, et les choses fonctionnent souvent comme on l'imagine.

Mais cette magie peut aussi etre un inconvenient. Si on ne comprend pas la reactivite de Vue, on peut se demander pourquoi certaines choses se mettent a jour automatiquement.

React est moins magique et plus explicite :

- On voit quand l'etat change.
- On voit quelle fonction modifie l'etat.
- On cree souvent une nouvelle valeur au lieu de modifier l'ancienne.

C'est parfois plus long, mais cela peut etre plus clair dans les grosses applications.

Conclusion :

- Vue est plus magique, donc plus rapide et agreable au debut.
- React est plus explicite, donc parfois plus verbeux, mais tres previsible.
- La magie est un avantage si elle simplifie le code, mais un inconvenient si elle cache trop ce qui se passe.

## Q13: Tu dois construire une application e-commerce avec 50+ pages, une equipe de 10 developpeurs, et un dashboard admin complexe. React ou Vue ? Justifie.

Pour ce type de projet, je choisirais souvent React, surtout si l'equipe est grande et que le projet doit durer longtemps.

React a plusieurs avantages pour une grande application :

- Il a un ecosysteme enorme.
- Beaucoup de developpeurs connaissent deja React.
- Il existe beaucoup de bibliotheques pour les dashboards, les formulaires, les tableaux, les graphiques et l'e-commerce.
- Sa maniere explicite de gerer les donnees peut aider dans un projet complexe.
- Redux Toolkit ou d'autres solutions de state management sont tres adaptees aux grosses applications.

Cela ne veut pas dire que Vue est un mauvais choix. Vue peut tres bien servir pour une grande application, surtout avec Pinia, Vue Router et TypeScript. Vue est aussi plus simple a lire pour beaucoup de developpeurs.

Mais avec 50+ pages, 10 developpeurs et un admin dashboard complexe, React a souvent un avantage grace a son ecosysteme, au marche du travail et aux outils disponibles.

Conclusion : je choisirais React pour ce cas precis, principalement pour l'ecosysteme, la scalabilite en equipe et la disponibilite des developpeurs.

## Q14: Un debutant qui n'a jamais utilise de framework JS veut apprendre. Tu recommandes React ou Vue en premier ? Pourquoi ?

Pour un vrai debutant, je recommande Vue en premier.

Vue est souvent plus facile pour commencer parce que :

- Le template ressemble a du HTML.
- `v-model` simplifie les formulaires.
- `v-if` et `v-for` sont faciles a comprendre.
- Un fichier `.vue` separe clairement la logique, le template et le style.
- Pinia est plus simple a apprendre que Redux.

Vue permet de construire rapidement quelque chose qui fonctionne. Cela donne confiance au debutant.

React est aussi tres important a apprendre, surtout pour le marche du travail. Mais React demande plus vite de comprendre JSX, l'immutabilite, `useState`, `useEffect`, les callbacks et parfois des concepts plus abstraits.

Conclusion :

- Pour apprendre les bases des frameworks : Vue d'abord.
- Pour chercher un maximum d'opportunites professionnelles ensuite : apprendre React aussi.
