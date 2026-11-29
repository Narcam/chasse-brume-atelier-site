# Maquettes P0 : L'Atelier du Chasse-Brume

Prototype **visuel et ergonomique** cliquable. Il ne se connecte ni au Drive ni à Gemini : les réponses de l'IA sont simulées, et les données fictives sont marquées « exemple ».

## Ouvrir
Double-cliquez sur `index.html`, ou collez dans votre navigateur :
`file:///D:/Antigravity/Atelier_Chasse_Brume_site/maquettes/index.html`

Vues directes : `#carte` · `#timeline` · `#chapitre` · `#scene` · `#tableau`. Ajoutez `?bible` pour ouvrir le panneau Bible (ex. `#chapitre?bible`).

## À essayer
| Écran | Interactions |
|---|---|
| **Carte** | glisser pour naviguer, molette pour zoomer · cliquer sur une île (panneau latéral) · **glisser une île** pour la déplacer · « Placer une île » puis clic sur la mer · cliquer sur une balise en mer · masquer le trajet ou le brouillard |
| **Timeline** | cliquer sur un chapitre · **glisser-déposer** une carte pour réordonner · boutons « + » pour insérer un chapitre |
| **Chapitre** | modifier le titre, la datation ou le synopsis directement à l'écran · choisir l'escale ou le statut · « Ouvrir l'éditeur » · retirer ou ajouter un élément · **glisser un élément du panneau Bible** dans « Éléments liés » · Copilote : générer, 📌 garder, 🔄 variante, 🗑️ rejeter · cocher la check-list · « Exporter vers la vidéo » |
| **Scène** | éléments hérités (mention *hérité*) · Atelier de dialogues : proposer, garder, régénérer, insérer · mode **Concentré** (touche `F`, `Échap` pour sortir) |
| **Tableau blanc** | déplacer les notes et les fiches · tâches du chapitre et tâches globales (ajout avec Entrée) |
| **Partout** | `Ctrl+K` palette de recherche et de création · `B` panneau Bible · témoin « ✓ Sauvegardé » |

## Fichiers
- `index.html` · `styles.css` (charte rétropunk, palette de la direction artistique) · `app.js` (interactions de démonstration)
- `assets/` : copies des références visuelles de la Bible (`REF_PERSO_*`, `REF_DECOR_*`), uniquement pour la maquette.

> shortcut: maquette jetable en HTML/JS natif, sans framework ; elle sera remplacée par l'application React à partir de la phase P1.
