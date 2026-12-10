# Portfolio éditorial — projet personnalisable

Une réimplémentation **indépendante** des interactions caractéristiques d'un portfolio narratif à huit objets : ouverture typographique, huit illustrations en série, petits rebonds, transition entre la grille et une grande illustration, lecture sur une feuille latérale, changement de chapitre, fermeture en cliquant en dehors du texte, et slider « version courte / récit complet ».

Ce projet **n'est pas le code source de Melike Turgut**. Les éléments graphiques inclus sont repris uniquement de votre ancien fichier HTML fourni dans cette conversation. Aucun asset ni police privée du site de référence n'est inclus. Les stickers restent des images 2D : ils réagissent à la souris avec une animation élastique, mais ne se déforment pas exactement comme les maillages WebGL de Melike.

## Démarrer

Ouvrez `index.html` dans Chrome ou Firefox. Aucune installation ni commande `npm` n'est nécessaire. Pour un serveur local, depuis ce dossier :

```bash
python -m http.server 8000
```

Puis allez sur <http://localhost:8000>.

## Personnaliser

- `content.js` : vos informations, les deux mots à l'accueil, les huit chapitres, leurs histoires et couleurs.
- `assets/iceland-photo.webp` : photo du fond islandais avec un léger mouvement de caméra en CSS. Le GIF original est superposé à faible opacité pour apporter un mouvement discret aux vagues.
- `assets/` : remplacez les huit illustrations par des fichiers PNG, WebP ou SVG, puis mettez les chemins à jour dans `content.js`.
- `styles.css` : typographies, tailles, disposition, couleurs et vitesse des transitions CSS.
- `app.js` : interactions JavaScript, animations de l'intro, changements de chapitres, transitions et curseur de lecture.

### Interactions

- Cliquer sur un objet ouvre un chapitre dans le panneau latéral.
- **Cliquer sur la grande zone à gauche du texte ferme le chapitre**, comme demandé.
- `×` ou `FERMER`, la touche `Échap` et le bouton `RETOUR` ferment également.
- Flèches gauche/droite : chapitre précédent/suivant (ou boutons en bas à gauche).
- Sur mobile : glisser horizontalement pour parcourir la collection. Le récit est placé sous l'image.
- Déplacer le curseur de « The Plot » vers la droite révèle l'histoire complète.
- Les liens `#chapter-01` … `#chapter-08` permettent d'ouvrir directement un chapitre.
- `prefers-reduced-motion` réduit les mouvements pour les visiteurs qui le demandent.

Le projet a été conçu pour fonctionner sans services externes, à l'exception du chargement optionnel des polices Google Fonts (les polices système prennent le relais hors ligne).

## Paysage islandais

Le fond de l’accueil et de l’introduction utilise votre photo `assets/iceland-photo.webp` (1536 × 1024 pixels). Un léger mouvement de caméra en CSS anime le paysage ; une légère superposition du GIF anime aussi les vagues. Le mouvement est désactivé si le visiteur préfère réduire les animations. Le GIF original (508 × 507 pixels) est affiché à 50 % d’opacité pour préserver les détails de la photo. Les textes crème et les panneaux de lecture pastel sont conservés.
