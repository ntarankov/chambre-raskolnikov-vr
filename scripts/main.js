const DUREE_MIN = 8000;
const MS_PAR_MOT = 380;

function jouerSon(src, options = {}) {
  const audio = new Audio(src);
  audio.loop = !!options.loop;
  audio.volume = options.volume ?? 1;
  audio.play().catch(() => {});
  return audio;
}

function couperLignes(ctx, texte, largeur) {
  const mots = texte.split(' ');
  const lignes = [];
  let ligne = '';
  for (const mot of mots) {
    const essai = ligne ? ligne + ' ' + mot : mot;
    if (ctx.measureText(essai).width > largeur && ligne) {
      lignes.push(ligne);
      ligne = mot;
    } else {
      ligne = essai;
    }
  }
  if (ligne) lignes.push(ligne);
  return lignes;
}

AFRAME.registerComponent('panneau', {
  init() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 1024;
    this.canvas.height = 600;
    this.ctx = this.canvas.getContext('2d');
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    const mesh = this.el.getObject3D('mesh');
    if (mesh) this.appliquer(mesh);
    else this.el.addEventListener('object3dset', () => this.appliquer(this.el.getObject3D('mesh')), { once: true });
    this.el.setAttribute('visible', false);
  },
  appliquer(mesh) {
    mesh.material.map = this.texture;
    mesh.material.transparent = true;
    mesh.material.needsUpdate = true;
  },
  afficher({ titre, texte, source }) {
    const c = this.ctx;
    c.clearRect(0, 0, 1024, 600);
    c.fillStyle = 'rgba(20, 16, 10, 0.86)';
    c.beginPath();
    c.roundRect(0, 0, 1024, 600, 28);
    c.fill();
    c.fillStyle = '#e8c77a';
    c.font = 'bold 46px Georgia, serif';
    c.fillText(titre, 50, 80);
    c.fillStyle = '#f2ead8';
    c.font = '38px Georgia, serif';
    const lignes = couperLignes(c, texte, 924);
    lignes.slice(0, 9).forEach((l, i) => c.fillText(l, 50, 145 + i * 46));
    if (source) {
      c.fillStyle = '#a99b80';
      c.font = 'italic 24px Georgia, serif';
      c.fillText('Crime et Châtiment, ' + source, 50, 570);
    }
    this.texture.needsUpdate = true;
    this.el.setAttribute('visible', true);
  },
  cacher() {
    this.el.setAttribute('visible', false);
  }
});

AFRAME.registerSystem('chambre', {
  init() {
    this.vus = new Set();
    this.audio = null;
    this.minuteur = null;
    this.total = Object.keys(SOUVENIRS).length;
  },
  panneau() {
    return document.querySelector('#panneau').components.panneau;
  },
  montrer(contenu, sonSrc) {
    clearTimeout(this.minuteur);
    if (this.audio) this.audio.pause();
    this.panneau().afficher(contenu);
    const mots = contenu.texte.split(' ').length;
    let duree = Math.max(DUREE_MIN, mots * MS_PAR_MOT);
    if (sonSrc) {
      this.audio = jouerSon(sonSrc);
      this.audio.addEventListener('loadedmetadata', () => {
        duree = Math.max(duree, this.audio.duration * 1000 + 1500);
        clearTimeout(this.minuteur);
        this.minuteur = setTimeout(() => this.panneau().cacher(), duree);
      });
    }
    this.minuteur = setTimeout(() => this.panneau().cacher(), duree);
  },
  ouvrir(id) {
    const contenu = SOUVENIRS[id];
    if (!contenu) return;
    this.montrer(contenu, `assets/audio/${id}.mp3`);
    if (!this.vus.has(id)) {
      this.vus.add(id);
      document.querySelector('#compteur').textContent = `Souvenirs : ${this.vus.size} / ${this.total}`;
      if (this.vus.size === this.total) {
        setTimeout(() => this.montrer(FIN, 'assets/audio/fin.mp3'), 14000);
      }
    }
  }
});

AFRAME.registerComponent('souvenir', {
  schema: { type: 'string' },
  init() {
    this.el.classList.add('souvenir');
    this.vu = false;
    this.el.addEventListener('click', () => {
      this.vu = true;
      this.el.sceneEl.systems.chambre.ouvrir(this.data);
      this.eclairer(0);
    });
    this.el.addEventListener('mouseenter', () => this.survol = true);
    this.el.addEventListener('mouseleave', () => this.survol = false);
  },
  eclairer(valeur) {
    this.el.object3D.traverse(o => {
      if (o.material && o.material.emissive) {
        o.material.emissive.setRGB(valeur, valeur * 0.8, valeur * 0.45);
      }
    });
  },
  tick(t) {
    if (this.survol) return this.eclairer(0.35);
    if (this.vu) return this.eclairer(0);
    this.eclairer(0.08 + 0.07 * Math.sin(t / 600));
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const accueil = document.querySelector('#accueil');
  document.querySelector('#entrer').addEventListener('click', () => {
    accueil.classList.add('cache');
    jouerSon('assets/audio/ambiance-rue.mp3', { loop: true, volume: 0.35 });
    jouerSon('assets/audio/horloge.mp3', { loop: true, volume: 0.25 });
    const scene = document.querySelector('a-scene');
    const lancer = () => scene.systems.chambre.montrer(INTRO, 'assets/audio/intro.mp3');
    if (scene.hasLoaded) lancer(); else scene.addEventListener('loaded', lancer);
  });
});
