import ariatMangaLonga from '../assets/images/ariat-manga-longa.jpg';
import chapeuFeltro from '../assets/images/chapeu-feltro.jpg';
import vestidoFloral from '../assets/images/vestido-floral.jpg';
import cinto from '../assets/images/cinto.jpg';

export type Product = {
  id: string;
  name: string;
  cat: string;
  price: number;
  tag: string;
  img: string;
};

export type CartItem = {
  id: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  img: string;
};

/** "Mais vendidos" — os queridinhos da tropa */
export const products: Product[] = [
  { id: 'camisa-ariat-manga-longa', name: 'Camisa Ariat Manga Longa', cat: 'Masculino', price: 419, tag: 'Ariat', img: ariatMangaLonga },
  { id: 'chapeu-feltro-aba-larga', name: 'Chapéu Feltro Aba Larga', cat: 'Unissex', price: 289, tag: '', img: chapeuFeltro },
  { id: 'vestido-country-floral', name: 'Vestido Country Floral', cat: 'Feminino', price: 299, tag: 'Novo', img: vestidoFloral },
  { id: 'cinto-couro-fivela', name: 'Cinto Couro Fivela', cat: 'Masculino', price: 179, tag: '', img: cinto },
];

/** Sacola já populada (espelha o protótipo do design) */
export const initialCart: CartItem[] = [
  { id: 'camisa-ariat-manga-longa', name: 'Camisa Ariat Manga Longa', variant: 'Tam. M · Branco', price: 419, qty: 1, img: ariatMangaLonga },
  { id: 'vestido-country-floral', name: 'Vestido Country Floral', variant: 'Tam. 38 · Floral', price: 299, qty: 1, img: vestidoFloral },
  { id: 'cinto-couro-boiadeira', name: 'Cinto Couro Boiadeira', variant: 'Tam. 95 cm · Caramelo', price: 179, qty: 2, img: cinto },
];

/** Frete grátis acima deste valor */
export const FREE_SHIPPING_THRESHOLD = 399;
export const SHIPPING_COST = 29.9;

export function brl(n: number): string {
  return 'R$ ' + Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
