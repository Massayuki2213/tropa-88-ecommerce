const features = [
  { icon: '↬', title: 'Envio Brasil afora', desc: 'Com rastreio, de Ibiúna/SP.' },
  { icon: '⬡', title: 'Compra no site', desc: 'Sem depender de mensagem.' },
  { icon: '⌂', title: 'Loja em Ibiúna', desc: 'Rua José Bonifácio, 113.' },
  { icon: '✆', title: 'Suporte no Zap', desc: 'Pra dúvidas — não pra fila.' },
];

export default function FeatureBar() {
  return (
    <section className="bg-[#3a2a1d] text-[#e8dcc6]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4">
        {features.map((f, i) => (
          <div
            key={f.title}
            className={`px-6 py-9 text-center ${
              i < 3 ? 'md:border-r md:border-white/[0.12]' : ''
            }`}
          >
            <div className="font-serif text-[22px] text-[#c8a064] mb-2">{f.icon}</div>
            <div className="font-semibold text-[14px] mb-[5px]">{f.title}</div>
            <div className="text-[12px] text-[#b3a488] leading-[1.5]">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
