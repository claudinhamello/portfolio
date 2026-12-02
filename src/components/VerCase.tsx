/** Rótulo e seta do link para o case, iguais em todos os projetos. Vai dentro de um link com a classe `group`. */
export function VerCase({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[15px] font-semibold text-roxo ${className}`}>
      Ver case
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </span>
  );
}
