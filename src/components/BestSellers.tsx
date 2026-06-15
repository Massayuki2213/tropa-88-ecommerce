import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function BestSellers() {
  const { addItem } = useCart();

  return (
    <section className="bg-[#efe4d2] px-6 lg:px-16 pt-6 pb-[72px]">
      <div className="max-w-[1280px] mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase text-[#8b4513] mb-2.5">
            — Os queridinhos da tropa —
          </div>
          <h3 className="font-serif font-bold text-[32px] md:text-[38px] text-[#3a2a1d]">
            Mais vendidos
          </h3>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[22px]">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-[#fbf6ec] border-2 border-[#3a2a1d] rounded-[5px] overflow-hidden flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] border-b-2 border-[#3a2a1d] overflow-hidden">
                {p.tag && (
                  <span className="absolute z-10 top-0 left-0 bg-[#8b4513] text-[#f6ecd9] font-mono text-[10px] tracking-[0.08em] uppercase px-[9px] py-[5px] rounded-br-[5px]">
                    {p.tag}
                  </span>
                )}
                <img src={p.img} alt={p.name} className="w-full h-full object-cover block" />
              </div>

              {/* Body */}
              <div className="px-4 pt-4 pb-[18px] flex flex-col flex-1">
                <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#8b7a5c] mb-1.5">
                  {p.cat}
                </div>
                <div className="font-serif text-[17px] font-semibold text-[#3a2a1d] leading-[1.25] mb-3">
                  {p.name}
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[16px] font-bold text-[#3a2a1d]">R$ {p.price}</span>
                  <button
                    onClick={() => addItem(p)}
                    className="bg-[#8b4513] text-[#f6ecd9] hover:bg-[#c8a064] hover:text-[#3a2a1d] rounded px-[13px] py-2 text-[12px] font-semibold transition-colors cursor-pointer"
                  >
                    + Sacola
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
