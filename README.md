# La chambre de Raskolnikov

Petite scène en réalité virtuelle qui reconstitue la chambre de Raskolnikov dans *Crime et Châtiment* de Dostoïevski (1866). Comme dans le roman, la pièce est minuscule et le plafond est très bas. Si on regarde un objet pendant deux secondes, le passage du roman qui en parle s'affiche.

Ce qu'on peut faire :

* regarder 6 objets (sofa, livres, théière, lettre de la mère, porte, fenêtre) pour lire les extraits
* suivre le nombre d'objets trouvés en haut à gauche
* jouer sur ordinateur, sur téléphone (en 360° ou avec un Cardboard) ou avec un casque VR

On ne se déplace pas dans la pièce, on peut seulement tourner la tête (3 DOF).

## Aperçu

![Aperçu de la scène](img/demo.gif)

## Lancer le projet

Version en ligne : https://ntarankov.github.io/chambre-raskolnikov-vr/

Pour tester en local il faut un petit serveur, sinon les textures ne se chargent pas :

```
cd chambre-raskolnikov-vr
python3 -m http.server 8000
```

Ensuite ouvrir http://localhost:8000. Avec un casque (par exemple un Quest), ouvrir l'adresse dans le navigateur du casque et appuyer sur le bouton VR en bas à droite.

## Bibliothèques

* [A-Frame](https://aframe.io) 1.6.0, mis dans le dossier `lib/` pour que ça marche aussi sans connexion (licence MIT, voir `lib/aframe-LICENSE.txt`)

Le code de la scène est dans `scripts/main.js` et les textes dans `scripts/textes.js`.

## Sources et licences

* Texte : Fiodor Dostoïevski, *Crime et Châtiment*, traduction de Victor Derély (1884), domaine public. Les extraits viennent de [Wikisource](https://fr.wikisource.org/wiki/Crime_et_Châtiment) (première partie, chapitres I et III). J'ai un peu raccourci certains passages.
* Textures (papier peint, parquet, plafond, tissu) : faites pour le projet.
* Les meubles et objets sont construits avec les formes de base d'A-Frame.

## Contexte

Ce projet a été développé dans le cadre du cours « Introduction à la réalité virtuelle et augmentée » dispensé par M. Isaac Pante.

