import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { resolveLanguage } from "@/lib/seo";

export type Lang = "fr" | "en" | "es";

type Dict = Record<string, string>;

const dictionaries: Record<Lang, Dict> = {
  fr: {
    "nav.prestations": "Prestations",
    "nav.showreel": "Showreel",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "nav.booking": "Booking",
    "hero.status": "Booking 2026-2027",
    "hero.role": "Master of Ceremonies / Host",
    "hero.title1": "Voix.",
    "hero.title2": "Rythme.",
    "hero.title3": "Presence.",
    "hero.desc":
      "Festivals, concerts, clubs. LE H fait vibrer le public en français, en anglais et en espagnol.",
    "hero.cta.showreel": "Voir le showreel",
    "hero.cta.book": "Réserver",
    "hero.scroll": "Scroll",
    "hero.location": "Paris · Worldwide",
    "prest.eyebrow": "Vibe Check",
    "prest.title": "Festivals, Concerts & Clubs",
    "prest.intro":
      "Trois terrains de jeu, une même obsession : transformer un public en une seule respiration.",
    "prest.1.tag": "Festivals",
    "prest.1.title": "Mainstage\nTakeovers",
    "prest.1.desc":
      "Maîtriser les grandes scènes, annoncer les artistes, tenir l'intensité de la foule.",
    "prest.2.tag": "Concerts & Live",
    "prest.2.title": "Concert &\nLive",
    "prest.2.desc":
      "Chauffe de salle, présentation des artistes et animation de lives, pour garder la scène et le public connectés.",
    "prest.3.tag": "Clubs",
    "prest.3.title": "The\nCatalyst Set",
    "prest.3.desc": "Hype, transitions, freestyle au mic. Une connexion totale avec le dancefloor.",
    "show.eyebrow": "Showreel 2026",
    "show.title1": "Voir, c'est",
    "show.title2": "entendre.",
    "show.live": "Live capture",
    "stats.events": "Événements",
    "stats.countries": "Pays",
    "stats.pax": "PAX cumulés",
    "stats.years": "Années",
    "about.eyebrow": "Profil 001",
    "about.title": "LE H, L'HOMME QUI DONNE L'ÉNERGIE",
    "about.intro":
      "Deux villes ont fait LE H. Abidjan lui a appris que la fête se vit avec le public, pas face à lui. Paris lui a appris à tenir une scène, à lire une salle en quelques secondes et à ne jamais laisser retomber l'énergie. De ces deux écoles est né un showman qui anime aujourd'hui des scènes partout dans le monde.\n\nPas seulement MC, pas seulement danseur, pas seulement animateur : un showman au sens fort, de ceux dont la seule présence transforme un lieu et dont on parle encore le lendemain matin.",
    "about.vibe.title": "THE VIBEGIVER",
    "about.vibe.p1":
      "« The Vibegiver » : le surnom ne sort pas d'une réunion marketing, il vient du public. Parce que c'est exactement ce que fait LE H : il donne. Il arrive avec une énergie brute, immédiate, et la distribue jusqu'à ce que la salle la lui renvoie. Il sait quand pousser, quand faire monter, quand laisser respirer un drop et quand descendre dans la fosse.\n\nC'est là que le danseur prend le relais du MC. Il ne se contente pas de parler dans un micro : il bouge, il occupe l'espace, il danse avec le public. Il ne remplit pas les silences, il installe une atmosphère. Ceux qui l'ont vu sur scène parlent d'une aura : cette capacité rare à embarquer une salle entière dans son univers et à y garder une bonne énergie toute la nuit.",
    "about.vibe.quote": "Là où beaucoup de hosts commentent la soirée, lui la fabrique.",
    "about.versatility.title": "LA VERSATILITÉ COMME SIGNATURE",
    "about.versatility.p1":
      "C'est peut-être son atout le plus précieux pour un programmateur : LE H s'adapte à tout. Un set amapiano sur la Piano People Stage d'Afro Nation, un festival qui réunit plus de 50 000 personnes. WECANDANCE, festival électro belge où le public ne vient pas chercher de l'afro. Une première partie de concert, de l'Accor Arena au Ziggo Dome. Un brunch afrobeats un dimanche midi à Barcelone. Une day party à Abidjan. Un événement de marque pour JD Sports ou Salomon. Chaque contexte a ses codes, et il les connaît tous.",
    "about.versatility.p2":
      "Il anime en français, en anglais et en espagnol. Ce n'est pas une ligne décorative sur un CV : c'est ce qui lui permet de tenir une scène à Amsterdam, Madrid, Oslo ou Abidjan avec la même intensité. Sur les événements internationaux, il fait le lien entre un line-up mondial et un public local.\n\nAvec plus de 300 dates, LE H est passé de nouvelle tête à valeur sûre de la scène afro-européenne, des festivals aux clubs, des premières parties aux événements de marque.",
    "about.conclusion": "Donnez-lui un micro et une foule. Le reste, il s'en occupe.",
    "about.tag.1": "Trilingue FR/EN/ES",
    "about.tag.2": "Énergie du public",
    "about.tag.3": "Improvisation",
    "about.tag.4": "Danse & présence scénique",
    "about.tag.5": "Complicité avec le DJ",
    "docs.press": "Dossier presse",
    "docs.press.info": "PDF · Français · 2,2 Mo",
    "docs.download": "Télécharger",
    "reel.unmute": "Activer le son",
    "reel.mute": "Couper le son",
    "about.fact.1": "Abidjan × Paris",
    "about.fact.1.l": "Les racines et le terrain de jeu",
    "about.fact.2": "The Vibegiver",
    "about.fact.2.l": "Le surnom donné par le public",
    "about.fact.3": "FR · EN · ES",
    "about.fact.3.l": "Trois langues au micro",
    "about.more": "Lire toute l'histoire",
    "about.less": "Réduire",
    "stages.eyebrow": "Scènes & marques",
    "stages.title": "Ils l'ont vu en live.",
    "a11y.skip": "Aller au contenu",
    "stages.brands": "Marques",
    "stages.cities": "Quelques villes",
    "stages.more": "et d'autres…",
    "stages.cities.list": "Paris · Amsterdam · Madrid · Oslo · Barcelone · Abidjan",
    "stages.venues": "Scènes",
    "stages.v1.type": "Festival",
    "stages.v1.detail": "Piano People Stage · 50 000+ personnes",
    "stages.v2.type": "Festival électro",
    "stages.v2.detail": "Belgique",
    "stages.v3.type": "Premières parties",
    "stages.v3.detail": "Asake · Omah Lay · Victony · Heavensam · Don Toliver",
    "stages.v4.type": "Première partie",
    "stages.v4.detail": "Amsterdam",
    "stages.v5.type": "Live",
    "stages.v5.detail": "France",
    "cta.copy": "Copier l'email",
    "cta.copied": "Copié",
    "cta.mail.subject": "Booking LE H",
    "cta.mail.body":
      "Bonjour,\n\nJe souhaite booker LE H pour un événement.\n\nDate :\nLieu / ville :\nType d'événement :\nNombre de personnes :\nDurée de la prestation :\n\nMerci !",
    "music.eyebrow": "Nouveau titre",
    "music.mini": "Il sort aussi ses propres sons.",
    "music.listen": "Écouter sur",
    "music.all": "Toutes les plateformes",
    "carousel.goto": "Aller à l'élément",
    "stages.v6.type": "Festival",
    "stages.v6.detail": "Paris · Hippodrome de Vincennes",
    "stages.v7.type": "Festival",
    "stages.v7.detail": "Abidjan",
    "cta.eyebrow": "Booking",
    "cta.title": "Prêt à mettre le feu ?",
    "cta.desc": "Disponibilités limitées pour la saison 2026-2027. Parlons de votre événement.",
    "cta.book": "Réserver",
    "cta.pdf": "Portfolio PDF",
    "footer.follow": "Suivre LE H",
    "footer.newtab": "nouvel onglet",
    "footer.rights": "© 2026 LE H Performance. Tous droits réservés.",
  },
  en: {
    "nav.prestations": "Services",
    "nav.showreel": "Showreel",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.booking": "Booking",
    "hero.status": "Booking 2026-2027",
    "hero.role": "Master of Ceremonies / Host",
    "hero.title1": "Voice.",
    "hero.title2": "Rhythm.",
    "hero.title3": "Presence.",
    "hero.desc":
      "Festivals, concerts, clubs. LE H gets crowds moving in English, French and Spanish.",
    "hero.cta.showreel": "Watch showreel",
    "hero.cta.book": "Book now",
    "hero.scroll": "Scroll",
    "hero.location": "Paris · Worldwide",
    "prest.eyebrow": "Vibe Check",
    "prest.title": "Festivals, Concerts & Clubs",
    "prest.intro": "Three playgrounds, one obsession: turning a crowd into a single breath.",
    "prest.1.tag": "Festivals",
    "prest.1.title": "Mainstage\nTakeovers",
    "prest.1.desc": "Owning the big stages, announcing artists, holding the crowd's intensity.",
    "prest.2.tag": "Concerts & Live Shows",
    "prest.2.title": "Concert &\nLive",
    "prest.2.desc":
      "Concert warm-ups, artist introductions and live show hosting, keeping the stage and the crowd connected.",
    "prest.3.tag": "Clubs",
    "prest.3.title": "The\nCatalyst Set",
    "prest.3.desc": "Hype, transitions, mic freestyle. Total connection with the dancefloor.",
    "show.eyebrow": "Showreel 2026",
    "show.title1": "To see is",
    "show.title2": "to hear.",
    "show.live": "Live capture",
    "stats.events": "Events",
    "stats.countries": "Countries",
    "stats.pax": "Attendees",
    "stats.years": "Years",
    "about.eyebrow": "Profile 001",
    "about.title": "LE H, THE MAN WHO BRINGS THE ENERGY",
    "about.intro":
      "Two cities made LE H. Abidjan taught him that a party is lived with the crowd, not in front of it. Paris taught him how to hold a stage, read a room in seconds and never let the energy drop. Out of these two schools came a showman who now hosts stages all over the world.\n\nNot just an MC, not just a dancer, not just a host: a showman in the truest sense, the kind whose presence alone transforms a room and who people are still talking about the next morning.",
    "about.vibe.title": "THE VIBEGIVER",
    "about.vibe.p1":
      "\"The Vibegiver\": the nickname didn't come out of a marketing meeting, it came from the crowd. Because that's exactly what LE H does: he gives. He arrives with raw, immediate energy and hands it out until the room gives it back. He knows when to push, when to build, when to let a drop breathe and when to get down into the pit.\n\nThat's where the dancer takes over from the MC. He doesn't just talk into a mic: he moves, he owns the space, he dances with the crowd. He doesn't fill silences, he sets a mood. People who've seen him on stage talk about an aura: that rare ability to pull a whole room into his world and keep the energy high all night long.",
    "about.vibe.quote": "Where many hosts comment on the night, he builds it.",
    "about.versatility.title": "VERSATILITY AS A SIGNATURE",
    "about.versatility.p1":
      "It may be his most valuable asset for a promoter: LE H adapts to everything. An amapiano set on Afro Nation's Piano People Stage, at a festival of over 50,000 people. WECANDANCE, the Belgian electronic festival where the crowd isn't there for afro. An opening act, from Accor Arena to Ziggo Dome. An afrobeats brunch on a Sunday afternoon in Barcelona. A day party in Abidjan. A brand event for JD Sports or Salomon. Every setting has its codes, and he knows them all.",
    "about.versatility.p2":
      "He hosts in French, English and Spanish. It's not a decorative line on a CV: it's what lets him hold a stage in Amsterdam, Madrid, Oslo or Abidjan with the same intensity. At international events, he is the link between a global line-up and a local crowd.\n\nWith more than 300 dates, LE H has gone from new face to safe bet of the Afro-European scene, from festivals to clubs, from opening acts to brand events.",
    "about.conclusion": "Give him a mic and a crowd. He'll take care of the rest.",
    "about.tag.1": "Trilingual FR/EN/ES",
    "about.tag.2": "Crowd energy",
    "about.tag.3": "Improvisation",
    "about.tag.4": "Dance & stage presence",
    "about.tag.5": "DJ connection",
    "docs.press": "Press kit",
    "docs.press.info": "PDF · French · 2.2 MB",
    "docs.download": "Download",
    "reel.unmute": "Turn sound on",
    "reel.mute": "Mute",
    "about.fact.1": "Abidjan × Paris",
    "about.fact.1.l": "Roots and playing field",
    "about.fact.2": "The Vibegiver",
    "about.fact.2.l": "A nickname given by the crowd",
    "about.fact.3": "FR · EN · ES",
    "about.fact.3.l": "Three languages on the mic",
    "about.more": "Read the full story",
    "about.less": "Show less",
    "stages.eyebrow": "Stages & brands",
    "stages.title": "They've seen him live.",
    "a11y.skip": "Skip to content",
    "stages.brands": "Brands",
    "stages.cities": "Some cities",
    "stages.more": "and more…",
    "stages.cities.list": "Paris · Amsterdam · Madrid · Oslo · Barcelona · Abidjan",
    "stages.venues": "Stages",
    "stages.v1.type": "Festival",
    "stages.v1.detail": "Piano People Stage · 50,000+ crowd",
    "stages.v2.type": "Electronic festival",
    "stages.v2.detail": "Belgium",
    "stages.v3.type": "Opening acts",
    "stages.v3.detail": "Asake · Omah Lay · Victony · Heavensam · Don Toliver",
    "stages.v4.type": "Opening act",
    "stages.v4.detail": "Amsterdam",
    "stages.v5.type": "Live",
    "stages.v5.detail": "France",
    "cta.copy": "Copy email",
    "cta.copied": "Copied",
    "cta.mail.subject": "Booking LE H",
    "cta.mail.body":
      "Hello,\n\nI'd like to book LE H for an event.\n\nDate:\nVenue / city:\nType of event:\nExpected attendance:\nSet length:\n\nThanks!",
    "music.eyebrow": "New track",
    "music.mini": "He also releases his own music.",
    "music.listen": "Listen on",
    "music.all": "All platforms",
    "carousel.goto": "Go to item",
    "stages.v6.type": "Festival",
    "stages.v6.detail": "Paris · Hippodrome de Vincennes",
    "stages.v7.type": "Festival",
    "stages.v7.detail": "Abidjan",
    "cta.eyebrow": "Booking",
    "cta.title": "Ready to set the room on fire?",
    "cta.desc": "Limited availability for the 2026-2027 season. Let's talk about your event.",
    "cta.book": "Book now",
    "cta.pdf": "Portfolio PDF",
    "footer.follow": "Follow LE H",
    "footer.newtab": "opens in a new tab",
    "footer.rights": "© 2026 LE H Performance. All rights reserved.",
  },
  es: {
    "nav.prestations": "Servicios",
    "nav.showreel": "Showreel",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",
    "nav.booking": "Reservas",
    "hero.status": "Reservas 2026-2027",
    "hero.role": "Maestro de Ceremonias / Host",
    "hero.title1": "Voz.",
    "hero.title2": "Ritmo.",
    "hero.title3": "Presencia.",
    "hero.desc":
      "Festivales, conciertos, clubs. LE H hace vibrar al público en español, francés e inglés.",
    "hero.cta.showreel": "Ver showreel",
    "hero.cta.book": "Reservar",
    "hero.scroll": "Scroll",
    "hero.location": "París · Mundo",
    "prest.eyebrow": "Vibe Check",
    "prest.title": "Festivales, Conciertos y Clubs",
    "prest.intro":
      "Tres terrenos de juego, una misma obsesión: convertir al público en una sola respiración.",
    "prest.1.tag": "Festivales",
    "prest.1.title": "Mainstage\nTakeovers",
    "prest.1.desc":
      "Dominar los grandes escenarios, presentar artistas, sostener la intensidad del público.",
    "prest.2.tag": "Conciertos y Espectáculos en Vivo",
    "prest.2.title": "Concert &\nLive",
    "prest.2.desc":
      "Animación de conciertos, presentación de artistas e interludios: una conexión constante entre el escenario y el público.",
    "prest.3.tag": "Clubs",
    "prest.3.title": "The\nCatalyst Set",
    "prest.3.desc": "Hype, transiciones, freestyle al micro. Conexión total con la pista.",
    "show.eyebrow": "Showreel 2026",
    "show.title1": "Ver es",
    "show.title2": "escuchar.",
    "show.live": "Captura en vivo",
    "stats.events": "Eventos",
    "stats.countries": "Países",
    "stats.pax": "Asistentes",
    "stats.years": "Años",
    "about.eyebrow": "Perfil 001",
    "about.title": "LE H, EL HOMBRE QUE DA LA ENERGÍA",
    "about.intro":
      "Dos ciudades hicieron a LE H. Abiyán le enseñó que la fiesta se vive con el público, no frente a él. París le enseñó a dominar un escenario, a leer una sala en segundos y a no dejar nunca que la energía decaiga. De esas dos escuelas nació un showman que hoy anima escenarios en todo el mundo.\n\nNo solo MC, no solo bailarín, no solo animador: un showman en el sentido pleno, de esos cuya sola presencia transforma un lugar y de quien se sigue hablando a la mañana siguiente.",
    "about.vibe.title": "THE VIBEGIVER",
    "about.vibe.p1":
      "«The Vibegiver»: el apodo no salió de una reunión de marketing, salió del público. Porque eso es exactamente lo que hace LE H: da. Llega con una energía bruta, inmediata, y la reparte hasta que la sala se la devuelve. Sabe cuándo empujar, cuándo hacer subir, cuándo dejar respirar un drop y cuándo bajar a la pista.\n\nAhí es donde el bailarín toma el relevo del MC. No se limita a hablar al micrófono: se mueve, ocupa el espacio, baila con el público. No llena los silencios, crea una atmósfera. Quienes lo han visto en el escenario hablan de un aura: esa rara capacidad de llevar a toda una sala a su universo y mantener la buena energía toda la noche.",
    "about.vibe.quote": "Donde muchos hosts comentan la noche, él la construye.",
    "about.versatility.title": "LA VERSATILIDAD COMO FIRMA",
    "about.versatility.p1":
      "Quizá sea su mayor baza para un programador: LE H se adapta a todo. Un set de amapiano en el Piano People Stage de Afro Nation, un festival de más de 50 000 personas. WECANDANCE, el festival electrónico belga donde el público no va a buscar afro. Un telonero de concierto, del Accor Arena al Ziggo Dome. Un brunch afrobeats un domingo al mediodía en Barcelona. Una day party en Abiyán. Un evento de marca para JD Sports o Salomon. Cada contexto tiene sus códigos, y él los conoce todos.",
    "about.versatility.p2":
      "Anima en francés, inglés y español. No es una línea decorativa en un CV: es lo que le permite sostener un escenario en Ámsterdam, Madrid, Oslo o Abiyán con la misma intensidad. En los eventos internacionales, es el vínculo entre un line-up mundial y un público local.\n\nCon más de 300 fechas, LE H ha pasado de cara nueva a valor seguro de la escena afroeuropea, de los festivales a los clubs, de los teloneros a los eventos de marca.",
    "about.conclusion": "Dale un micrófono y una multitud. El resto, se encarga él.",
    "about.tag.1": "Trilingüe FR/EN/ES",
    "about.tag.2": "Energía del público",
    "about.tag.3": "Improvisación",
    "about.tag.4": "Baile & presencia escénica",
    "about.tag.5": "Conexión con el DJ",
    "docs.press": "Dossier de prensa",
    "docs.press.info": "PDF · Francés · 2,2 MB",
    "docs.download": "Descargar",
    "reel.unmute": "Activar sonido",
    "reel.mute": "Silenciar",
    "about.fact.1": "Abidjan × París",
    "about.fact.1.l": "Las raíces y el terreno de juego",
    "about.fact.2": "The Vibegiver",
    "about.fact.2.l": "Un apodo que le dio el público",
    "about.fact.3": "FR · EN · ES",
    "about.fact.3.l": "Tres idiomas al micrófono",
    "about.more": "Leer toda la historia",
    "about.less": "Mostrar menos",
    "stages.eyebrow": "Escenarios & marcas",
    "stages.title": "Lo han visto en vivo.",
    "a11y.skip": "Ir al contenido",
    "stages.brands": "Marcas",
    "stages.cities": "Algunas ciudades",
    "stages.more": "y más…",
    "stages.cities.list": "París · Ámsterdam · Madrid · Oslo · Barcelona · Abiyán",
    "stages.venues": "Escenarios",
    "stages.v1.type": "Festival",
    "stages.v1.detail": "Piano People Stage · más de 50 000 personas",
    "stages.v2.type": "Festival electrónico",
    "stages.v2.detail": "Bélgica",
    "stages.v3.type": "Teloneros",
    "stages.v3.detail": "Asake · Omah Lay · Victony · Heavensam · Don Toliver",
    "stages.v4.type": "Telonero",
    "stages.v4.detail": "Ámsterdam",
    "stages.v5.type": "En vivo",
    "stages.v5.detail": "Francia",
    "cta.copy": "Copiar email",
    "cta.copied": "Copiado",
    "cta.mail.subject": "Booking LE H",
    "cta.mail.body":
      "Hola,\n\nMe gustaría contratar a LE H para un evento.\n\nFecha:\nLugar / ciudad:\nTipo de evento:\nNúmero de personas:\nDuración:\n\n¡Gracias!",
    "music.eyebrow": "Nuevo tema",
    "music.mini": "También lanza su propia música.",
    "music.listen": "Escuchar en",
    "music.all": "Todas las plataformas",
    "carousel.goto": "Ir al elemento",
    "stages.v6.type": "Festival",
    "stages.v6.detail": "París · Hipódromo de Vincennes",
    "stages.v7.type": "Festival",
    "stages.v7.detail": "Abiyán",
    "cta.eyebrow": "Reservas",
    "cta.title": "¿Listo para prender fuego?",
    "cta.desc": "Disponibilidad limitada para la temporada 2026-2027. Hablemos de tu evento.",
    "cta.book": "Reservar",
    "cta.pdf": "Portfolio PDF",
    "footer.follow": "Sigue a LE H",
    "footer.newtab": "nueva pestaña",
    "footer.rights": "© 2026 LE H Performance. Todos los derechos reservados.",
  },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (key: string) => string };
const LangContext = createContext<Ctx | null>(null);

function syncLangSideEffects(l: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = l;
}

export function LangProvider({ children }: { children: ReactNode }) {
  const search = useSearch({ strict: false });
  const navigate = useNavigate();
  const lang = resolveLanguage(search.lang);
  useEffect(() => {
    let initial: Lang | null = null;
    try {
      const url = new URL(window.location.href);
      const q = url.searchParams.get("lang") as Lang | null;
      if (q && ["fr", "en", "es"].includes(q)) initial = q;
      if (!initial) {
        const saved = localStorage.getItem("leh_lang") as Lang | null;
        if (saved && ["fr", "en", "es"].includes(saved)) initial = saved;
      }
      if (!initial) {
        const nav = (navigator.language || "fr").slice(0, 2).toLowerCase() as Lang;
        if (["fr", "en", "es"].includes(nav)) initial = nav;
      }
    } catch {
      /* storage or navigator unavailable: fall back to French */
    }
    const resolved: Lang = initial ?? "fr";
    if (!search.lang)
      void navigate({
        to: ".",
        search: (previous) => ({ ...previous, lang: resolved }),
        replace: true,
      });
    syncLangSideEffects(resolved);
    // Runs once on mount: resolves the initial language from URL, storage or browser.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    syncLangSideEffects(lang);
  }, [lang]);
  const setLang = (l: Lang) => {
    void navigate({ to: ".", search: (previous) => ({ ...previous, lang: l }), replace: true });
    try {
      localStorage.setItem("leh_lang", l);
    } catch {
      /* private browsing: preference is simply not remembered */
    }
    syncLangSideEffects(l);
  };
  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (key: string) => dictionaries[lang][key] ?? dictionaries.fr[key] ?? key,
    }),
    [lang],
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useI18n must be used within LangProvider");
  return ctx;
}

export function LangSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();
  const langs: Lang[] = ["fr", "en", "es"];
  return (
    <div
      className={`inline-flex items-center sm:gap-1 text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] ${className}`}
    >
      {langs.map((l, i) => (
        <span key={l} className="flex items-center sm:gap-1">
          <button
            type="button"
            onClick={() => setLang(l)}
            className={`inline-flex items-center justify-center min-h-11 min-w-9 sm:min-w-11 px-1 sm:px-1.5 transition-colors cursor-pointer ${
              lang === l ? "text-accent" : "text-white/50 hover:text-white"
            }`}
            aria-label={`Switch language to ${l.toUpperCase()}`}
            aria-pressed={lang === l}
          >
            {l.toUpperCase()}
          </button>
          {i < langs.length - 1 && (
            <span className="hidden sm:inline text-white/20" aria-hidden="true">
              /
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
