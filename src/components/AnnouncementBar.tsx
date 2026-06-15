export default function AnnouncementBar({ middle = 'Direto de Ibiúna/SP' }: { middle?: string }) {
  return (
    <div className="bg-[#3a2a1d] py-2.5 px-4 sm:px-8 flex items-center justify-center flex-wrap gap-x-3 sm:gap-x-[22px] gap-y-1 font-mono text-[10px] sm:text-[11px] tracking-[0.1em] uppercase text-[#e3cfa8] text-center">
      <span>★ Envio para todo o Brasil</span>
      <span className="text-[#c8a064]">·</span>
      <span>{middle}</span>
      <span className="text-[#c8a064]">·</span>
      <span>Suporte: (15) 99630-2899</span>
    </div>
  );
}
