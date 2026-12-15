import { useState } from "react";

const examples = {
  en: [
    "English",
    "Crescent bag",
    "Lightweight nylon, adjustable strap.",
    "Add to cart",
    "Added to cart",
  ],
  pt: [
    "Português",
    "Bolsa meia-lua",
    "Náilon leve, alça ajustável.",
    "Adicionar ao carrinho",
    "Adicionado ao carrinho",
  ],
  fr: [
    "Français",
    "Sac croissant",
    "Nylon léger, bandoulière réglable.",
    "Ajouter au panier",
    "Ajouté au panier",
  ],
  es: [
    "Español",
    "Bolso media luna",
    "Nailon ligero, correa ajustable.",
    "Añadir al carrito",
    "Añadido al carrito",
  ],
};

type Language = keyof typeof examples;

export default function Demo({
  locale,
  label,
  storefront,
}: {
  locale: Language;
  label: string;
  storefront: string;
}) {
  const [language, select] = useState<Language>(locale);
  const [added, setAdded] = useState(false);
  const [, name, detail, buy, confirmation] = examples[language];
  return (
    <section id="translation" className="tag" aria-label={storefront}>
      <svg
        className="curl"
        viewBox="0 0 90 90"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M78 88Q74 42 10 9M13 29 9 8l22 1" />
      </svg>
      <div className="languages">
        <strong>{label}</strong>
        {(Object.keys(examples) as Language[]).map((key) => (
          <button
            key={key}
            type="button"
            lang={key}
            aria-label={examples[key][0]}
            aria-pressed={language === key}
            onClick={() => select(key)}
          >
            {key.toUpperCase()}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div lang={language} className="example">
          <strong>
            <span key={language}>{name}</span>
            <span>$49</span>
          </strong>
          <p key={detail}>{detail}</p>
          <button
            type="button"
            aria-pressed={added}
            onClick={() => setAdded(!added)}
          >
            {added && (
              <svg
                width="1em"
                height="1em"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                <path d="m3 12 6 6 12-12" />
              </svg>
            )}
            {added ? confirmation : buy}
          </button>
        </div>
      </div>
    </section>
  );
}
