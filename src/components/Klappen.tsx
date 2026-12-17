import { Klappenkopf } from "./Teile";

const PUNKT = "group/klappe border-b border-[#c9bfae]";

function Frage({ frage, antwort }: { frage: string; antwort: string }) {
  return (
    <details className={PUNKT}>
      <Klappenkopf>
        <h3 className="text-[1.08rem] font-bold leading-snug">{frage}</h3>
      </Klappenkopf>
      <p className="max-w-[720px] pb-4">{antwort}</p>
    </details>
  );
}

/** Die ersten Fragen stehen da, der Rest hinter einer weiteren Klappe */
export function Fragen({ fragen, zuerst = 5 }: { fragen: { frage: string; antwort: string }[]; zuerst?: number }) {
  const mehr = fragen.slice(zuerst);
  return (
    <div className="border-t-2 border-anthrazit">
      {fragen.slice(0, zuerst).map((f) => (
        <Frage key={f.frage} {...f} />
      ))}
      {mehr.length > 0 && (
        <details className="group/mehr">
          <summary className="flex min-h-14 items-center font-semibold underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-anthrazit">
            <span className="group-[&[open]:not([data-schliesst])]/mehr:hidden">Weitere Fragen ({mehr.length})</span>
            <span className="hidden group-[&[open]:not([data-schliesst])]/mehr:inline">Weniger Fragen</span>
          </summary>
          <div className="border-t border-[#c9bfae]">
            {mehr.map((f) => (
              <Frage key={f.frage} {...f} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
