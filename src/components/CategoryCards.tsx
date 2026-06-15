import masculino from '../assets/images/velho.webp';
import feminino from '../assets/images/mulher.jpg';

const categories = [
  { label: 'Masculino', image: masculino, href: '/masculino', objectPosition: 'center' },
  { label: 'Feminino', image: feminino, href: '/feminino', objectPosition: 'center 25%' },
];

export default function CategoryCards() {
  return (
    <section className="bg-[#efe4d2] px-6 lg:px-16 py-14">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        {categories.map((cat) => (
          <a
            key={cat.label}
            href={cat.href}
            className="group relative aspect-[16/9] border-2 border-[#3a2a1d] rounded-[5px] overflow-hidden flex items-end p-[30px]"
          >
            <img
              src={cat.image}
              alt={cat.label}
              style={{ objectPosition: cat.objectPosition }}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(33,24,16,0) 35%, rgba(33,24,16,0.78) 100%)',
              }}
            />
            <div className="relative z-10">
              <div className="font-serif font-bold text-[32px] text-[#f9f1e2] [text-shadow:0_2px_12px_rgba(0,0,0,0.5)] leading-tight">
                {cat.label}
              </div>
              <span className="font-mono text-[12px] font-semibold tracking-[0.06em] uppercase text-[#e9c987]">
                Explorar a tropa →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
