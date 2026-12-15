export const languages = {
  en: "English",
  pt: "Português",
  es: "Español",
  fr: "Français",
};
export type Locale = keyof typeof languages;
export const locales = Object.keys(languages) as Locale[];
export const localePath = (locale: Locale) => locale === "en" ? "" : locale + "/";
export const pagePath = (locale: Locale) => import.meta.env.BASE_URL + localePath(locale);

const english = {
  lang: "en",
  og: "en_US",
  selector: "Page language",
  title: "Versalo | One-click Shopify translation in 30 languages",
  description:
    "Translate your Shopify store into 30 languages in one click with Versalo. Try a product translation and sign up for Starter at $19/month.",
  imageAlt: "Versalo translates an orange crescent bag listing into French.",
  bag: "Orange crescent bag",
  benefits: "Benefits",
  pricing: "Pricing",
  start: "Get started",
  headline: ["Sell in 30", "languages", "by Friday"],
  intro: ["Translate your Shopify store", "into 30 languages in one click."],
  month: "/month",
  demo: "Try a translation",
  storefront: "Example storefront",
  heading: "Your store, in their words",
  blocks: [
    [
      "One listing, 30 languages",
      "Write your listings once in Shopify. Versalo translates your whole catalog in one click.",
    ],
    [
      "Answer “Will it fit?”",
      "A shopper in Madrid can see that the strap adjusts without leaving your product page to look up a word.",
    ],
    [
      "Make the next click clear",
      "If shoppers browse in French, they can add the bag to their cart in French, too.",
    ],
  ],
  features: [
    "One-click Shopify store translation",
    "30 languages in one plan",
    "Product listings and cart buttons",
  ],
  form: {
    heading: "Sign up for Starter",
    name: "Name",
    email: "Email",
    submit: "Get started",
    thanks: "Thanks for signing up!",
    success: "Your Starter signup is complete.",
    missingName: "Enter your name.",
    missingEmail: "Enter your email address.",
    invalidEmail: "Use a valid email, like alex@example.com.",
  },
  footer: "Footer",
  tagline: ["One Shopify store.", "30 ways to say hello."],
  explore: "Explore",
  signup: "Sign up",
  back: "Back to top",
  faq: "Common questions",
  questions: [
    [
      "How does Versalo work?",
      "Write your listings in Shopify, then use Versalo to translate your storefront in one click. Shoppers can read product details and cart buttons in their language.",
    ],
    [
      "Does Starter include all 30 languages?",
      "Yes. The $19 monthly price covers all 30 languages.",
    ],
    [
      "Can I see a translation before I sign up?",
      "Yes. Choose a language in the sample storefront to see the product name, description and cart button change.",
    ],
  ],
};
export type Copy = typeof english;
export const copy: Record<Locale, Copy> = {
  en: english,
  pt: {
    lang: "pt-BR",
    og: "pt_BR",
    selector: "Idioma da página",
    title: "Versalo | Traduza sua loja Shopify para 30 idiomas em um clique",
    description:
      "Traduza sua loja Shopify para 30 idiomas em um clique com o Versalo. Teste a tradução de um produto e cadastre-se no Starter por US$ 19 por mês.",
    imageAlt:
      "O Versalo traduz para o francês a página de uma bolsa meia-lua laranja.",
    bag: "Bolsa meia-lua laranja",
    benefits: "Benefícios",
    pricing: "Preço",
    start: "Começar",
    headline: ["Venda em", "30 idiomas", "até sexta"],
    intro: ["Traduza sua loja Shopify para", "30 idiomas em um clique."],
    month: "/mês",
    demo: "Teste a tradução",
    storefront: "Loja de exemplo",
    heading: "Sua loja, no idioma de cada cliente",
    blocks: [
      [
        "Um anúncio, 30 idiomas",
        "Escreva a descrição de cada produto uma vez na Shopify. O Versalo traduz o catálogo inteiro em um clique.",
      ],
      [
        "Mostre se o produto serve",
        "Quem compra em Madri vê que a alça é ajustável sem precisar sair da página para procurar o significado de uma palavra.",
      ],
      [
        "Deixe claro onde clicar",
        "Se o cliente lê a descrição da bolsa em francês, também pode adicioná-la ao carrinho em francês.",
      ],
    ],
    features: [
      "Tradução da loja Shopify em um clique",
      "30 idiomas em um único plano",
      "Páginas de produto e botões do carrinho",
    ],
    form: {
      heading: "Cadastre-se no Starter",
      name: "Nome",
      email: "E-mail",
      submit: "Começar",
      thanks: "Obrigado pelo cadastro!",
      success: "Seu cadastro no plano Starter foi concluído.",
      missingName: "Digite seu nome.",
      missingEmail: "Digite seu e-mail.",
      invalidEmail: "Digite um e-mail válido, como alex@example.com.",
    },
    footer: "Rodapé",
    tagline: ["Uma loja Shopify.", "30 formas de dizer olá."],
    explore: "Explore",
    signup: "Cadastre-se",
    back: "Voltar ao topo",
    faq: "Perguntas frequentes",
    questions: [
      [
        "Como funciona o Versalo?",
        "Cadastre seus produtos na Shopify e traduza sua loja em um clique com o Versalo. Cada cliente pode ler os detalhes dos produtos e os botões do carrinho no próprio idioma.",
      ],
      [
        "O Starter inclui os 30 idiomas?",
        "Sim. A mensalidade de US$ 19 inclui todos os 30 idiomas.",
      ],
      [
        "Posso testar antes de me cadastrar?",
        "Sim. Escolha um idioma na loja de exemplo e veja como mudam o nome do produto, a descrição e o botão do carrinho.",
      ],
    ],
  },
  es: {
    lang: "es",
    og: "es_ES",
    selector: "Idioma de la página",
    title: "Versalo | Traduce tu tienda Shopify a 30 idiomas con un clic",
    description:
      "Con Versalo, traduce tu tienda Shopify a 30 idiomas con un clic. Prueba la traducción de un producto y regístrate en Starter por 19 USD al mes.",
    imageAlt:
      "Versalo traduce al francés la ficha de un bolso naranja de media luna.",
    bag: "Bolso naranja de media luna",
    benefits: "Ventajas",
    pricing: "Precio",
    start: "Empezar",
    headline: ["Vende en", "30 idiomas", "este viernes"],
    intro: ["Traduce tu tienda Shopify a", "30 idiomas con un solo clic."],
    month: "/mes",
    demo: "Prueba la traducción",
    storefront: "Tienda de ejemplo",
    heading: "Tu tienda, en el idioma de cada cliente",
    blocks: [
      [
        "Una ficha, 30 idiomas",
        "Escribe las fichas de tus productos una sola vez en Shopify. Versalo traduce todo tu catálogo con un clic.",
      ],
      [
        "Resuelve dudas sobre el ajuste",
        "Quien compra en Madrid puede ver que la correa es ajustable sin salir de la página para buscar una palabra.",
      ],
      [
        "Guía el siguiente clic",
        "Si alguien lee la descripción del bolso en francés, también puede añadirlo al carrito en francés.",
      ],
    ],
    features: [
      "Traducción de tu tienda Shopify con un clic",
      "30 idiomas en un solo plan",
      "Fichas de producto y botones del carrito",
    ],
    form: {
      heading: "Regístrate en Starter",
      name: "Nombre",
      email: "Correo electrónico",
      submit: "Empezar",
      thanks: "¡Gracias por registrarte!",
      success: "Tu registro en el plan Starter se ha completado.",
      missingName: "Escribe tu nombre.",
      missingEmail: "Escribe tu correo electrónico.",
      invalidEmail: "Escribe un correo válido, como alex@example.com.",
    },
    footer: "Pie de página",
    tagline: ["Una tienda Shopify.", "30 formas de decir hola."],
    explore: "Explora",
    signup: "Regístrate",
    back: "Volver arriba",
    faq: "Preguntas frecuentes",
    questions: [
      [
        "¿Cómo funciona Versalo?",
        "Crea las fichas de tus productos en Shopify y traduce tu tienda con un clic. Tus clientes pueden leer los detalles del producto y los botones del carrito en su idioma.",
      ],
      [
        "¿Starter incluye los 30 idiomas?",
        "Sí. La cuota mensual de 19 USD incluye los 30 idiomas.",
      ],
      [
        "¿Puedo probar la traducción antes de registrarme?",
        "Sí. Elige un idioma en la tienda de ejemplo para ver cómo cambian el nombre del producto, la descripción y el botón del carrito.",
      ],
    ],
  },
  fr: {
    lang: "fr",
    og: "fr_FR",
    selector: "Langue de la page",
    title:
      "Versalo | Traduisez votre boutique Shopify en 30 langues en un clic",
    description:
      "Avec Versalo, traduisez votre boutique Shopify en 30 langues en un clic. Testez la traduction d’une fiche produit et choisissez Starter à 19 $ US par mois.",
    imageAlt: "Versalo traduit en français la fiche d’un sac croissant orange.",
    bag: "Sac croissant orange",
    benefits: "Avantages",
    pricing: "Tarif",
    start: "Démarrer",
    headline: ["Vendez en", "30 langues", "dès vendredi"],
    intro: ["Traduisez votre boutique Shopify", "en 30 langues en un clic."],
    month: "/mois",
    demo: "Testez la traduction",
    storefront: "Boutique de démonstration",
    heading: "Votre boutique parle leur langue",
    blocks: [
      [
        "Une fiche, 30 langues",
        "Rédigez vos fiches produit une seule fois dans Shopify. Versalo traduit tout votre catalogue en un clic.",
      ],
      [
        "La bandoulière est-elle réglable ?",
        "À Madrid, votre clientèle peut vérifier que la bandoulière est réglable sans quitter la fiche produit pour chercher un mot.",
      ],
      [
        "Facilitez le passage au panier",
        "Une personne qui lit la fiche du sac en français peut aussi l’ajouter à son panier en français.",
      ],
    ],
    features: [
      "Traduction de votre boutique Shopify en un clic",
      "30 langues dans une seule formule",
      "Fiches produit et boutons du panier",
    ],
    form: {
      heading: "Inscription à Starter",
      name: "Nom",
      email: "Adresse e-mail",
      submit: "Démarrer",
      thanks: "Merci pour votre inscription !",
      success: "Votre inscription à la formule Starter est confirmée.",
      missingName: "Saisissez votre nom.",
      missingEmail: "Saisissez votre adresse e-mail.",
      invalidEmail:
        "Saisissez une adresse valide, par exemple alex@example.com.",
    },
    footer: "Pied de page",
    tagline: ["Une boutique Shopify.", "30 façons de dire bonjour."],
    explore: "Découvrir",
    signup: "S’inscrire",
    back: "Haut de page",
    faq: "Questions fréquentes",
    questions: [
      [
        "Comment fonctionne Versalo ?",
        "Rédigez vos fiches produit dans Shopify, puis traduisez votre boutique en un clic avec Versalo. Vos clients peuvent lire les détails des produits et les boutons du panier dans leur langue.",
      ],
      [
        "Les 30 langues sont-elles incluses dans Starter ?",
        "Oui. Le tarif mensuel de 19 $ US comprend les 30 langues.",
      ],
      [
        "Puis-je tester la traduction avant de m’inscrire ?",
        "Oui. Choisissez une langue dans la boutique de démonstration pour voir la traduction du nom du produit, de sa description et du bouton du panier.",
      ],
    ],
  },
};
