import logo from '../assets/logo.jpg'
import heroBg from '../assets/maitretomate5.jpg'

import beaumarche1 from '../assets/beaumarche1.jpg'
import beaumarche2 from '../assets/beaumarche2.jpg'
import beaumarche3 from '../assets/beaumarche3.jpg'

import terrejaune1 from '../assets/terrejaune1.jpg'
import terrejaune2 from '../assets/terrejaune2.jpg'
import terrejaune3 from '../assets/terrejaune3.jpg'

import lingwala1 from '../assets/lingwala1.jpg'
import lingwala2 from '../assets/lingwala2.jpg'
import lingwala3 from '../assets/lingwala3.jpg'

import maitretomate1 from '../assets/maitretoamte1.jpg'
import maitretomate2 from '../assets/maitretomate2.jpg'
import maitretomate3 from '../assets/maitretomate3.jpg'
import maitretomate4 from '../assets/maitretomate4.jpg'
import maitretomate6 from '../assets/maitretomate6.jpg'
import maitretomate7 from '../assets/maitretomate7.jpg'
import maitretomate8 from '../assets/maitretomate8.jpg'

import plat1 from '../assets/486275281_122115759104774414_7194356246234369995_n.jpg'
import plat2 from '../assets/476823762_122093397860774414_4987585420662200118_n.jpg'
import plat3 from '../assets/476817307_122093398028774414_8436935567474035595_n.jpg'
import plat4 from '../assets/486353110_122115757916774414_752089262979315015_n.jpg'
import plat5 from '../assets/486534422_122115758918774414_2901015341574054276_n.jpg'
import plat6 from '../assets/559248790_25201397576164353_2203142431560760931_n.jpg'

export const SITE = {
  name: 'Gastronomie 85N Chez Maître Tomate',
  shortName: 'Maître Tomate',
  tagline: 'Le vrai goût de la bonne cuisine congolaise.',
  logo,
  heroBg,
  phone: '0813 801 421',
  phoneHref: 'tel:+243813801421',
  whatsapp: '+243 973 205 194',
  whatsappHref: 'https://wa.me/243973205194',
  facebook:
    'https://web.facebook.com/p/Gastronomie-85-Chez-Ma%C3%AEtre-Tomate-61573232421315/',
}

export const NAV_LINKS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'apropos', label: 'À propos' },
  { id: 'services', label: 'Services' },
  { id: 'galerie', label: 'Galerie' },
  { id: 'adresses', label: 'Adresses' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT_POINTS = [
  {
    title: 'Qualité',
    text: 'Produits frais et recettes maison, servis avec exigence.',
  },
  {
    title: 'Hygiène',
    text: 'Cuisine soignée et espaces propres pour votre tranquillité.',
  },
  {
    title: 'Rapidité',
    text: 'Service efficace, sur place ou en livraison.',
  },
  {
    title: 'Accueil',
    text: 'Une équipe chaleureuse qui vous fait sentir chez vous.',
  },
]

export const SERVICES = [
  {
    id: 'restauration',
    title: 'Restauration',
    description:
      'Savourez nos plats dans un cadre convivial, idéal pour déjeuner ou dîner en famille.',
    image: maitretomate2,
  },
  {
    id: 'traiteur',
    title: 'Service traiteur',
    description:
      'Mariages, cérémonies et fêtes : menus sur mesure pour vos grands moments.',
    image: maitretomate4,
  },
  {
    id: 'livraison',
    title: 'Livraison',
    description:
      'Commandez et recevez vos plats préférés rapidement, où que vous soyez.',
    image: maitretomate7,
  },
]

export const GALLERY_IMAGES = [
  { src: plat6, alt: 'Plat signature Maître Tomate' },
  { src: maitretomate6, alt: 'Ambiance restaurant' },
  { src: plat1, alt: 'Spécialité culinaire' },
  { src: maitretomate8, alt: 'Service traiteur' },
  { src: plat4, alt: 'Cuisine congolaise' },
  { src: beaumarche2, alt: 'Point de vente Beau Marché' },
  { src: terrejaune2, alt: 'Terre Jaune' },
  { src: lingwala2, alt: 'Lingwala' },
  { src: plat5, alt: 'Plat du jour' },
  { src: maitretomate3, alt: 'Table dressée' },
  { src: plat2, alt: 'Assiette généreuse' },
  { src: plat3, alt: 'Saveurs authentiques' },
]

export const LOCATIONS = [
  {
    id: 'beaumarche',
    name: 'Barumbu – Beau Marché',
    address: 'Av/ Progrès N° 5046',
    reference: 'Réf. : Chettaah',
    image: beaumarche1,
    gallery: [beaumarche1, beaumarche2, beaumarche3],
  },
  {
    id: 'terrejaune',
    name: "N'sele – Terre Jaune",
    address: 'Av/ Kandula N° 175',
    reference: 'Réf. : École Onoyi',
    image: terrejaune1,
    gallery: [terrejaune1, terrejaune2, terrejaune3],
  },
  {
    id: 'kintambo',
    name: 'Kintambo',
    address: 'Av/ Kasa-Vubu',
    reference: 'Réf. : Arrêt Quado, entrée Mont Fleurie',
    image: maitretomate1,
    gallery: [maitretomate1, maitretomate2],
  },
  {
    id: 'ngiringiri',
    name: 'Ngiringiri',
    address: "Av/ Kingabwa N° 42",
    reference: 'Réf. : En face de Vandom',
    image: maitretomate3,
    gallery: [maitretomate3, maitretomate4],
  },
  {
    id: 'lingwala',
    name: 'Lingwala',
    address: 'Av/ Kikwit N° 219',
    reference: 'Réf. : ISIPA Mushi',
    image: lingwala1,
    gallery: [lingwala1, lingwala2, lingwala3],
  },
]
