import type { Locale } from '@/app/[locale]/dictionaries'

/**
 * Content for the localized "Professionals" page, one block per locale.
 * Every claim here is about HotelsWithPets itself (what the site does, how to
 * report an error), so it is verifiable and never invented. Strings use
 * backticks to avoid apostrophe escaping. No em-dashes, no ellipsis.
 */
export type ProFaq = { q: string; a: string }

export type ProCopy = {
  metaTitle: string
  metaDescription: string
  breadcrumb: string
  heroEyebrow: string
  heroTitle: string
  heroIntro: string
  stats: { n: string; label: string }[]
  introP1: string
  introP2: string
  hotelsH2: string
  hotelsP1: string
  hotelsList: string[]
  hotelsP2: string
  prosH2: string
  prosP1: string
  prosList: string[]
  prosP2: string
  tooollyEyebrow: string
  tooollyTitle: string
  tooollyBody: string
  tooollyLink: string
  faqH2: string
  faq: ProFaq[]
  updated: string
  lang: string
}

export const PRO_COPY: Record<Locale, ProCopy> = {
  fr: {
    metaTitle: `Professionnels de l'animal : hôtels, pensions, vétérinaires | HotelsWithPets`,
    metaDescription: `Vous êtes hôtelier, vétérinaire, pension, garde ou toiletteur ? Comment HotelsWithPets présente les hébergements acceptant les animaux, comment signaler une information erronée, et ce que le site apporte à vos clients qui voyagent avec leur animal.`,
    breadcrumb: `Professionnels`,
    heroEyebrow: `Pour les professionnels du monde animal`,
    heroTitle: `Professionnels de l'animal`,
    heroIntro: `HotelsWithPets est un guide indépendant des hébergements qui acceptent les animaux, dans plus de 400 destinations européennes et en sept langues. Cette page s'adresse aux hôteliers, cliniques vétérinaires, pensions, gardes d'animaux et toiletteurs : voici comment le site fonctionne pour vous et pour vos clients qui voyagent avec leur animal.`,
    stats: [
      { n: `400+`, label: `destinations européennes` },
      { n: `7`, label: `langues` },
      { n: `8`, label: `rubriques pratiques par ville` },
    ],
    introP1: `Les voyageurs qui partent avec un chien ou un chat cherchent des informations fiables : un hôtel qui accepte vraiment leur animal, une plage où la baignade est autorisée, un restaurant avec terrasse, un vétérinaire ouvert en cas d'urgence. HotelsWithPets réunit ces informations ville par ville, pour leur éviter les mauvaises surprises une fois sur place.`,
    introP2: `Si votre activité touche de près ou de loin au voyage avec un animal, vous avez un intérêt commun avec nous : une information juste. Cette page explique comment contribuer à cette justesse et comment le site peut servir votre clientèle.`,
    hotelsH2: `Hôtels et hébergements`,
    hotelsP1: `Chaque hôtel listé sur HotelsWithPets l'est avec sa politique animaux : acceptation des chiens ou des chats, supplément éventuel, limite de taille ou de poids, conditions particulières. Ces règles changent, et une information périmée dessert autant l'établissement que le voyageur.`,
    hotelsList: [
      `Une condition d'accueil qui a changé (nombre d'animaux, taille, espèces acceptées)`,
      `Un supplément animal qui n'est plus à jour`,
      `Un hôtel présenté comme acceptant les animaux alors qu'il ne les accepte plus, ou l'inverse`,
    ],
    hotelsP2: `Si vous gérez un établissement et qu'une information est inexacte, signalez-le par le formulaire de contact : nous corrigeons les fiches à la main et nous lisons chaque message. La correction est gratuite et ne demande aucune contrepartie.`,
    prosH2: `Vétérinaires, pensions, gardes et toiletteurs`,
    prosP1: `Vos clients partent en vacances ou en déplacement avec leur animal, et ils vous posent souvent les mêmes questions pratiques. HotelsWithPets répond à ces questions pour chaque destination.`,
    prosList: [
      `Les vétérinaires locaux, y compris les services d'urgence et de garde`,
      `Les plages et les parcs où les animaux sont autorisés, et les règles de laisse`,
      `Les restaurants et terrasses qui acceptent les animaux, et les règles des transports`,
      `Les pensions et services de garde sur place`,
    ],
    prosP2: `Vous pouvez recommander le site à votre clientèle qui voyage : c'est un repère pratique et gratuit, sans compte à créer. Et si vous repérez une information locale erronée dans votre ville, le même formulaire de contact nous permet de la corriger.`,
    tooollyEyebrow: `Pour votre activité`,
    tooollyTitle: `Logiciels de gestion pour vétérinaires`,
    tooollyBody: `Vous êtes vétérinaire ? Comparez les logiciels de gestion de clinique : dossier de l'animal, rendez-vous, rappels de vaccins, facturation et stock de pharmacie. Le comparatif est publié par Tooolly, un site du même éditeur que HotelsWithPets.`,
    tooollyLink: `Voir le comparatif des logiciels vétérinaires`,
    faqH2: `Questions fréquentes`,
    faq: [
      { q: `Comment signaler une information erronée sur un hôtel ?`, a: `Par le formulaire de contact du site. Indiquez l'hôtel, la ville et l'information à corriger. Nous modifions les fiches à la main et nous répondons.` },
      { q: `Référencer mon hôtel ou ma pension coûte quelque chose ?`, a: `Corriger ou mettre à jour la politique animaux d'un établissement déjà listé est gratuit. HotelsWithPets reste un guide éditorial indépendant, pas un annuaire payant.` },
      { q: `Puis-je recommander HotelsWithPets à mes clients ?`, a: `Oui, librement. Le site est gratuit, consultable sans compte, et pensé pour les voyageurs qui partent avec un animal. C'est un service utile à proposer à une clientèle qui voyage.` },
      { q: `Le lien vers Tooolly est-il un lien publicitaire ?`, a: `Non. Tooolly est un site du même éditeur, et nous le précisons par transparence. Il n'y a pas de paiement derrière ce lien ; c'est une ressource utile pour les vétérinaires.` },
    ],
    updated: `décembre 2026`,
    lang: `fr`,
  },

  en: {
    metaTitle: `For pet professionals: hotels, boarding, vets | HotelsWithPets`,
    metaDescription: `Hotelier, vet, boarding kennel, pet sitter or groomer? How HotelsWithPets lists pet-friendly accommodation, how to report an error, and what the site offers your clients who travel with their animal.`,
    breadcrumb: `Professionals`,
    heroEyebrow: `For professionals in the pet world`,
    heroTitle: `Pet professionals`,
    heroIntro: `HotelsWithPets is an independent guide to pet-friendly accommodation across more than 400 European destinations, in seven languages. This page is for hoteliers, veterinary clinics, boarding kennels, pet sitters and groomers: here is how the site works for you and for your clients who travel with their animal.`,
    stats: [
      { n: `400+`, label: `European destinations` },
      { n: `7`, label: `languages` },
      { n: `8`, label: `practical sections per city` },
    ],
    introP1: `Travellers leaving with a dog or a cat want reliable information: a hotel that truly accepts their animal, a beach where swimming is allowed, a restaurant with a terrace, a vet open in an emergency. HotelsWithPets gathers this city by city, so they avoid bad surprises once they arrive.`,
    introP2: `If your business touches travel with an animal in any way, you share a common interest with us: accurate information. This page explains how to help keep it accurate and how the site can serve your clientele.`,
    hotelsH2: `Hotels and accommodation`,
    hotelsP1: `Every hotel on HotelsWithPets is listed with its pet policy: whether dogs or cats are accepted, any surcharge, size or weight limits, specific conditions. These rules change, and outdated information hurts the property as much as the traveller.`,
    hotelsList: [
      `An admission condition that has changed (number of pets, size, species accepted)`,
      `A pet surcharge that is no longer current`,
      `A hotel shown as pet-friendly when it no longer is, or the other way round`,
    ],
    hotelsP2: `If you run a property and something is inaccurate, report it through the contact form: we edit listings by hand and we read every message. The correction is free and asks nothing in return.`,
    prosH2: `Vets, boarding, sitters and groomers`,
    prosP1: `Your clients travel with their animal on holiday or for work, and they often ask you the same practical questions. HotelsWithPets answers them for each destination.`,
    prosList: [
      `Local vets, including emergency and out-of-hours services`,
      `Beaches and parks where animals are allowed, and leash rules`,
      `Restaurants and terraces that accept animals, and transport rules`,
      `Boarding and pet-sitting services on site`,
    ],
    prosP2: `You can recommend the site to clients who travel: it is a free, practical reference with no account to create. And if you spot wrong local information in your own city, the same contact form lets us fix it.`,
    tooollyEyebrow: `For your practice`,
    tooollyTitle: `Veterinary practice management software`,
    tooollyBody: `Are you a vet? Compare practice management software: patient records, appointments, vaccine reminders, invoicing and pharmacy stock. The comparison is published by Tooolly, a site from the same publisher as HotelsWithPets.`,
    tooollyLink: `Compare veterinary practice software`,
    faqH2: `Frequently asked questions`,
    faq: [
      { q: `How do I report wrong information about a hotel?`, a: `Through the contact form. Give the hotel, the city and what needs correcting. We edit listings by hand and we reply.` },
      { q: `Does listing my hotel or kennel cost anything?`, a: `Correcting or updating the pet policy of a property already listed is free. HotelsWithPets is an independent editorial guide, not a paid directory.` },
      { q: `Can I recommend HotelsWithPets to my clients?`, a: `Yes, freely. The site is free, usable without an account, and built for travellers leaving with an animal. It is a useful service to offer a travelling clientele.` },
      { q: `Is the link to Tooolly an advertisement?`, a: `No. Tooolly is a site from the same publisher, which we state for transparency. There is no payment behind this link; it is a useful resource for vets.` },
    ],
    updated: `December 2026`,
    lang: `en`,
  },

  es: {
    metaTitle: `Profesionales del sector animal: hoteles, residencias, veterinarios | HotelsWithPets`,
    metaDescription: `¿Eres hotelero, veterinario, residencia canina, cuidador o peluquero? Cómo presenta HotelsWithPets los alojamientos que admiten animales, cómo señalar un dato erróneo y qué aporta el sitio a tus clientes que viajan con su animal.`,
    breadcrumb: `Profesionales`,
    heroEyebrow: `Para profesionales del mundo animal`,
    heroTitle: `Profesionales del sector animal`,
    heroIntro: `HotelsWithPets es una guía independiente de alojamientos que admiten animales, en más de 400 destinos europeos y en siete idiomas. Esta página es para hoteleros, clínicas veterinarias, residencias, cuidadores y peluqueros caninos: así funciona el sitio para ti y para tus clientes que viajan con su animal.`,
    stats: [
      { n: `400+`, label: `destinos europeos` },
      { n: `7`, label: `idiomas` },
      { n: `8`, label: `secciones prácticas por ciudad` },
    ],
    introP1: `Quienes viajan con un perro o un gato buscan información fiable: un hotel que admita de verdad a su animal, una playa donde esté permitido el baño, un restaurante con terraza, un veterinario abierto en caso de urgencia. HotelsWithPets reúne todo esto ciudad por ciudad, para que no se lleven sorpresas al llegar.`,
    introP2: `Si tu actividad tiene que ver con los viajes con animales, compartes con nosotros un mismo interés: una información correcta. Esta página explica cómo contribuir a esa exactitud y cómo el sitio puede ayudar a tu clientela.`,
    hotelsH2: `Hoteles y alojamientos`,
    hotelsP1: `Cada hotel que aparece en HotelsWithPets lo hace con su política de animales: si admite perros o gatos, el suplemento, los límites de tamaño o peso y las condiciones particulares. Estas normas cambian, y un dato caducado perjudica tanto al establecimiento como al viajero.`,
    hotelsList: [
      `Una condición de admisión que ha cambiado (número de animales, tamaño, especies admitidas)`,
      `Un suplemento por animal que ya no está actualizado`,
      `Un hotel presentado como pet-friendly cuando ya no lo es, o al revés`,
    ],
    hotelsP2: `Si gestionas un establecimiento y hay un dato inexacto, comunícalo por el formulario de contacto: editamos las fichas a mano y leemos todos los mensajes. La corrección es gratuita y no pide nada a cambio.`,
    prosH2: `Veterinarios, residencias, cuidadores y peluqueros`,
    prosP1: `Tus clientes viajan con su animal de vacaciones o por trabajo, y a menudo te hacen las mismas preguntas prácticas. HotelsWithPets las responde para cada destino.`,
    prosList: [
      `Los veterinarios locales, incluidos los servicios de urgencia y de guardia`,
      `Las playas y parques donde se admiten animales, y las normas sobre la correa`,
      `Los restaurantes y terrazas que admiten animales, y las normas del transporte`,
      `Las residencias y servicios de cuidado en el destino`,
    ],
    prosP2: `Puedes recomendar el sitio a tu clientela que viaja: es una referencia práctica y gratuita, sin necesidad de crear cuenta. Y si detectas un dato local erróneo en tu ciudad, el mismo formulario de contacto nos permite corregirlo.`,
    tooollyEyebrow: `Para tu actividad`,
    tooollyTitle: `Programas de gestión para veterinarios`,
    tooollyBody: `¿Eres veterinario? Compara los programas de gestión de clínica: historial del animal, citas, recordatorios de vacunas, facturación y stock de farmacia. El comparativo lo publica Tooolly, un sitio del mismo editor que HotelsWithPets.`,
    tooollyLink: `Comparar programas de gestión veterinaria`,
    faqH2: `Preguntas frecuentes`,
    faq: [
      { q: `¿Cómo señalo un dato erróneo sobre un hotel?`, a: `Por el formulario de contacto. Indica el hotel, la ciudad y el dato a corregir. Editamos las fichas a mano y respondemos.` },
      { q: `¿Aparecer con mi hotel o residencia tiene algún coste?`, a: `Corregir o actualizar la política de animales de un establecimiento ya listado es gratis. HotelsWithPets es una guía editorial independiente, no un directorio de pago.` },
      { q: `¿Puedo recomendar HotelsWithPets a mis clientes?`, a: `Sí, con total libertad. El sitio es gratuito, se consulta sin cuenta y está pensado para quienes viajan con un animal. Es un servicio útil para una clientela que viaja.` },
      { q: `¿El enlace a Tooolly es publicidad?`, a: `No. Tooolly es un sitio del mismo editor, y lo indicamos por transparencia. No hay pago detrás de este enlace; es un recurso útil para los veterinarios.` },
    ],
    updated: `diciembre de 2026`,
    lang: `es`,
  },

  pt: {
    metaTitle: `Profissionais do setor animal: hotéis, pensões, veterinários | HotelsWithPets`,
    metaDescription: `É hoteleiro, veterinário, pensão, cuidador ou tosquiador? Como o HotelsWithPets apresenta os alojamentos que aceitam animais, como assinalar uma informação errada e o que o site traz aos seus clientes que viajam com o animal.`,
    breadcrumb: `Profissionais`,
    heroEyebrow: `Para profissionais do mundo animal`,
    heroTitle: `Profissionais do setor animal`,
    heroIntro: `O HotelsWithPets é um guia independente de alojamentos que aceitam animais, em mais de 400 destinos europeus e em sete línguas. Esta página destina-se a hoteleiros, clínicas veterinárias, pensões, cuidadores e tosquiadores: eis como o site funciona para si e para os seus clientes que viajam com o animal.`,
    stats: [
      { n: `400+`, label: `destinos europeus` },
      { n: `7`, label: `línguas` },
      { n: `8`, label: `secções práticas por cidade` },
    ],
    introP1: `Quem viaja com um cão ou um gato procura informação fiável: um hotel que aceite mesmo o animal, uma praia onde o banho seja permitido, um restaurante com esplanada, um veterinário aberto em caso de urgência. O HotelsWithPets reúne tudo isto cidade a cidade, para evitar surpresas desagradáveis à chegada.`,
    introP2: `Se a sua atividade tem que ver com viajar com um animal, partilha connosco o mesmo interesse: uma informação correta. Esta página explica como contribuir para essa exatidão e como o site pode servir a sua clientela.`,
    hotelsH2: `Hotéis e alojamentos`,
    hotelsP1: `Cada hotel no HotelsWithPets aparece com a sua política de animais: se aceita cães ou gatos, o suplemento, os limites de tamanho ou peso e as condições particulares. Estas regras mudam, e uma informação desatualizada prejudica tanto o estabelecimento como o viajante.`,
    hotelsList: [
      `Uma condição de admissão que mudou (número de animais, tamanho, espécies aceites)`,
      `Um suplemento por animal que já não está atualizado`,
      `Um hotel apresentado como pet-friendly quando já não o é, ou o contrário`,
    ],
    hotelsP2: `Se gere um estabelecimento e há uma informação incorreta, assinale-a pelo formulário de contacto: editamos as fichas à mão e lemos todas as mensagens. A correção é gratuita e não pede nada em troca.`,
    prosH2: `Veterinários, pensões, cuidadores e tosquiadores`,
    prosP1: `Os seus clientes viajam com o animal em férias ou em trabalho, e fazem-lhe muitas vezes as mesmas perguntas práticas. O HotelsWithPets responde-lhes para cada destino.`,
    prosList: [
      `Os veterinários locais, incluindo os serviços de urgência e de permanência`,
      `As praias e os parques onde os animais são permitidos, e as regras de trela`,
      `Os restaurantes e esplanadas que aceitam animais, e as regras dos transportes`,
      `As pensões e serviços de guarda no destino`,
    ],
    prosP2: `Pode recomendar o site à sua clientela que viaja: é uma referência prática e gratuita, sem conta para criar. E se detetar uma informação local errada na sua cidade, o mesmo formulário de contacto permite-nos corrigi-la.`,
    tooollyEyebrow: `Para a sua atividade`,
    tooollyTitle: `Software de gestão para veterinários`,
    tooollyBody: `É veterinário? Compare os softwares de gestão de clínica: ficha do animal, marcações, lembretes de vacinas, faturação e stock de farmácia. O comparativo é publicado pela Tooolly, um site do mesmo editor que o HotelsWithPets.`,
    tooollyLink: `Comparar software de gestão veterinária`,
    faqH2: `Perguntas frequentes`,
    faq: [
      { q: `Como assinalo uma informação errada sobre um hotel?`, a: `Pelo formulário de contacto. Indique o hotel, a cidade e a informação a corrigir. Editamos as fichas à mão e respondemos.` },
      { q: `Aparecer com o meu hotel ou pensão tem algum custo?`, a: `Corrigir ou atualizar a política de animais de um estabelecimento já listado é gratuito. O HotelsWithPets é um guia editorial independente, não um diretório pago.` },
      { q: `Posso recomendar o HotelsWithPets aos meus clientes?`, a: `Sim, com total liberdade. O site é gratuito, consultável sem conta e pensado para quem viaja com um animal. É um serviço útil para uma clientela que viaja.` },
      { q: `O link para a Tooolly é publicidade?`, a: `Não. A Tooolly é um site do mesmo editor, e indicamo-lo por transparência. Não há pagamento por detrás deste link; é um recurso útil para os veterinários.` },
    ],
    updated: `dezembro de 2026`,
    lang: `pt`,
  },

  de: {
    metaTitle: `Für Tierprofis: Hotels, Tierpensionen, Tierärzte | HotelsWithPets`,
    metaDescription: `Hotelier, Tierarzt, Tierpension, Tierbetreuer oder Hundefriseur? Wie HotelsWithPets haustierfreundliche Unterkünfte listet, wie Sie eine falsche Angabe melden und was die Seite Ihren mit Tier reisenden Kunden bietet.`,
    breadcrumb: `Fachleute`,
    heroEyebrow: `Für Fachleute rund ums Tier`,
    heroTitle: `Fachleute rund ums Tier`,
    heroIntro: `HotelsWithPets ist ein unabhängiger Ratgeber für haustierfreundliche Unterkünfte in über 400 europäischen Reisezielen und in sieben Sprachen. Diese Seite richtet sich an Hoteliers, Tierarztpraxen, Tierpensionen, Tierbetreuer und Hundefriseure: So funktioniert die Seite für Sie und für Ihre mit Tier reisenden Kunden.`,
    stats: [
      { n: `400+`, label: `europäische Reiseziele` },
      { n: `7`, label: `Sprachen` },
      { n: `8`, label: `praktische Rubriken pro Stadt` },
    ],
    introP1: `Wer mit Hund oder Katze verreist, sucht verlässliche Informationen: ein Hotel, das das Tier wirklich aufnimmt, einen Strand mit erlaubtem Baden, ein Restaurant mit Terrasse, einen im Notfall geöffneten Tierarzt. HotelsWithPets bündelt das Stadt für Stadt, damit es vor Ort keine bösen Überraschungen gibt.`,
    introP2: `Wenn Ihre Tätigkeit mit dem Reisen mit Tier zu tun hat, teilen Sie mit uns dasselbe Interesse: richtige Informationen. Diese Seite erklärt, wie Sie zu dieser Richtigkeit beitragen und wie die Seite Ihrer Kundschaft dienen kann.`,
    hotelsH2: `Hotels und Unterkünfte`,
    hotelsP1: `Jedes Hotel auf HotelsWithPets erscheint mit seiner Tierregelung: ob Hunde oder Katzen erlaubt sind, ein möglicher Aufpreis, Größen- oder Gewichtsgrenzen, besondere Bedingungen. Diese Regeln ändern sich, und eine veraltete Angabe schadet dem Betrieb ebenso wie dem Reisenden.`,
    hotelsList: [
      `Eine geänderte Aufnahmebedingung (Anzahl der Tiere, Größe, erlaubte Arten)`,
      `Ein Tieraufpreis, der nicht mehr aktuell ist`,
      `Ein als haustierfreundlich gezeigtes Hotel, das es nicht mehr ist, oder umgekehrt`,
    ],
    hotelsP2: `Wenn Sie einen Betrieb führen und eine Angabe falsch ist, melden Sie sie über das Kontaktformular: Wir pflegen die Einträge von Hand und lesen jede Nachricht. Die Korrektur ist kostenlos und verlangt nichts im Gegenzug.`,
    prosH2: `Tierärzte, Pensionen, Betreuer und Hundefriseure`,
    prosP1: `Ihre Kunden reisen mit ihrem Tier in den Urlaub oder beruflich und stellen Ihnen oft dieselben praktischen Fragen. HotelsWithPets beantwortet sie für jedes Reiseziel.`,
    prosList: [
      `Die örtlichen Tierärzte, einschließlich Not- und Bereitschaftsdienst`,
      `Strände und Parks, an denen Tiere erlaubt sind, und die Leinenregeln`,
      `Restaurants und Terrassen, die Tiere aufnehmen, und die Regeln im Nahverkehr`,
      `Pensionen und Betreuungsangebote vor Ort`,
    ],
    prosP2: `Sie können die Seite Ihrer reisenden Kundschaft empfehlen: Sie ist ein kostenloser, praktischer Anlaufpunkt ohne Konto. Und wenn Ihnen in Ihrer Stadt eine falsche örtliche Angabe auffällt, können wir sie über dasselbe Kontaktformular korrigieren.`,
    tooollyEyebrow: `Für Ihre Praxis`,
    tooollyTitle: `Praxissoftware für Tierärzte`,
    tooollyBody: `Sie sind Tierarzt? Vergleichen Sie die Praxisverwaltungssoftware: Patientenakte, Termine, Impferinnerungen, Abrechnung und Apothekenbestand. Der Vergleich wird von Tooolly veröffentlicht, einer Seite desselben Herausgebers wie HotelsWithPets.`,
    tooollyLink: `Praxissoftware für Tierärzte vergleichen`,
    faqH2: `Häufige Fragen`,
    faq: [
      { q: `Wie melde ich eine falsche Angabe zu einem Hotel?`, a: `Über das Kontaktformular. Nennen Sie Hotel, Stadt und die zu korrigierende Angabe. Wir pflegen die Einträge von Hand und antworten.` },
      { q: `Kostet die Aufnahme meines Hotels oder meiner Pension etwas?`, a: `Die Tierregelung eines bereits gelisteten Betriebs zu korrigieren oder zu aktualisieren ist kostenlos. HotelsWithPets ist ein unabhängiger redaktioneller Ratgeber, kein bezahltes Verzeichnis.` },
      { q: `Darf ich HotelsWithPets meinen Kunden empfehlen?`, a: `Ja, gern. Die Seite ist kostenlos, ohne Konto nutzbar und für Menschen gedacht, die mit einem Tier verreisen. Ein nützlicher Hinweis für eine reisende Kundschaft.` },
      { q: `Ist der Link zu Tooolly Werbung?`, a: `Nein. Tooolly ist eine Seite desselben Herausgebers, was wir aus Transparenz angeben. Hinter dem Link steht keine Zahlung; er ist eine nützliche Ressource für Tierärzte.` },
    ],
    updated: `Dezember 2026`,
    lang: `de`,
  },

  nl: {
    metaTitle: `Voor dierprofessionals: hotels, pensions, dierenartsen | HotelsWithPets`,
    metaDescription: `Hotelier, dierenarts, dierenpension, oppas of trimmer? Hoe HotelsWithPets huisdiervriendelijke accommodaties toont, hoe u een fout meldt en wat de site biedt aan uw klanten die met hun dier reizen.`,
    breadcrumb: `Professionals`,
    heroEyebrow: `Voor professionals in de dierenwereld`,
    heroTitle: `Dierprofessionals`,
    heroIntro: `HotelsWithPets is een onafhankelijke gids voor huisdiervriendelijke accommodaties in meer dan 400 Europese bestemmingen en in zeven talen. Deze pagina is voor hoteliers, dierenartsenpraktijken, pensions, dierenoppassen en trimmers: zo werkt de site voor u en voor uw klanten die met hun dier reizen.`,
    stats: [
      { n: `400+`, label: `Europese bestemmingen` },
      { n: `7`, label: `talen` },
      { n: `8`, label: `praktische rubrieken per stad` },
    ],
    introP1: `Wie met een hond of kat op reis gaat, zoekt betrouwbare informatie: een hotel dat het dier echt toelaat, een strand waar zwemmen mag, een restaurant met terras, een dierenarts die open is bij nood. HotelsWithPets verzamelt dit stad per stad, zodat er ter plaatse geen nare verrassingen zijn.`,
    introP2: `Als uw activiteit met reizen met een dier te maken heeft, deelt u met ons hetzelfde belang: juiste informatie. Deze pagina legt uit hoe u aan die juistheid bijdraagt en hoe de site uw klanten kan helpen.`,
    hotelsH2: `Hotels en accommodaties`,
    hotelsP1: `Elk hotel op HotelsWithPets staat vermeld met zijn huisdierbeleid: of honden of katten welkom zijn, een eventuele toeslag, grootte- of gewichtsgrenzen, bijzondere voorwaarden. Deze regels veranderen, en verouderde informatie schaadt het bedrijf net zo goed als de reiziger.`,
    hotelsList: [
      `Een toelatingsvoorwaarde die is gewijzigd (aantal dieren, grootte, toegestane soorten)`,
      `Een huisdiertoeslag die niet meer klopt`,
      `Een hotel dat als huisdiervriendelijk wordt getoond terwijl het dat niet meer is, of andersom`,
    ],
    hotelsP2: `Runt u een bedrijf en is iets onjuist, meld het dan via het contactformulier: we bewerken de vermeldingen met de hand en lezen elk bericht. De correctie is gratis en vraagt niets terug.`,
    prosH2: `Dierenartsen, pensions, oppassen en trimmers`,
    prosP1: `Uw klanten reizen met hun dier op vakantie of voor werk, en stellen u vaak dezelfde praktische vragen. HotelsWithPets beantwoordt ze voor elke bestemming.`,
    prosList: [
      `De lokale dierenartsen, inclusief spoed- en wachtdienst`,
      `Stranden en parken waar dieren welkom zijn, en de aanlijnregels`,
      `Restaurants en terrassen die dieren toelaten, en de regels in het openbaar vervoer`,
      `Pensions en oppasdiensten ter plaatse`,
    ],
    prosP2: `U kunt de site aanbevelen aan uw reizende klanten: het is een gratis, praktisch naslagwerk zonder account. En als u in uw eigen stad verkeerde lokale informatie opmerkt, kunnen we die via hetzelfde contactformulier corrigeren.`,
    tooollyEyebrow: `Voor uw praktijk`,
    tooollyTitle: `Praktijksoftware voor dierenartsen`,
    tooollyBody: `Bent u dierenarts? Vergelijk de praktijkbeheersoftware: patiëntendossier, afspraken, vaccinatieherinneringen, facturatie en apotheekvoorraad. De vergelijking wordt gepubliceerd door Tooolly, een site van dezelfde uitgever als HotelsWithPets.`,
    tooollyLink: `Vergelijk software voor dierenartspraktijken`,
    faqH2: `Veelgestelde vragen`,
    faq: [
      { q: `Hoe meld ik verkeerde informatie over een hotel?`, a: `Via het contactformulier. Geef het hotel, de stad en wat er gecorrigeerd moet worden. We bewerken de vermeldingen met de hand en antwoorden.` },
      { q: `Kost het iets om mijn hotel of pension te vermelden?`, a: `Het huisdierbeleid van een reeds vermeld bedrijf corrigeren of bijwerken is gratis. HotelsWithPets is een onafhankelijke redactionele gids, geen betaalde gids.` },
      { q: `Mag ik HotelsWithPets aan mijn klanten aanbevelen?`, a: `Ja, vrijuit. De site is gratis, te raadplegen zonder account en gemaakt voor wie met een dier reist. Een nuttige dienst voor een reizende klantenkring.` },
      { q: `Is de link naar Tooolly reclame?`, a: `Nee. Tooolly is een site van dezelfde uitgever, wat we uit transparantie vermelden. Er zit geen betaling achter deze link; het is een nuttige bron voor dierenartsen.` },
    ],
    updated: `december 2026`,
    lang: `nl`,
  },

  it: {
    metaTitle: `Per i professionisti degli animali: hotel, pensioni, veterinari | HotelsWithPets`,
    metaDescription: `Albergatore, veterinario, pensione, dog sitter o toelettatore? Come HotelsWithPets presenta le strutture che accettano animali, come segnalare un dato errato e cosa offre il sito ai tuoi clienti che viaggiano con l'animale.`,
    breadcrumb: `Professionisti`,
    heroEyebrow: `Per i professionisti del mondo animale`,
    heroTitle: `Professionisti degli animali`,
    heroIntro: `HotelsWithPets è una guida indipendente alle strutture che accettano animali, in oltre 400 destinazioni europee e in sette lingue. Questa pagina è per albergatori, cliniche veterinarie, pensioni, dog sitter e toelettatori: ecco come funziona il sito per te e per i tuoi clienti che viaggiano con l'animale.`,
    stats: [
      { n: `400+`, label: `destinazioni europee` },
      { n: `7`, label: `lingue` },
      { n: `8`, label: `sezioni pratiche per città` },
    ],
    introP1: `Chi parte con un cane o un gatto cerca informazioni affidabili: un hotel che accetti davvero l'animale, una spiaggia dove sia consentita la balneazione, un ristorante con dehors, un veterinario aperto in caso di urgenza. HotelsWithPets raccoglie tutto questo città per città, per evitare brutte sorprese all'arrivo.`,
    introP2: `Se la tua attività ha a che fare con il viaggio con un animale, condividi con noi lo stesso interesse: un'informazione corretta. Questa pagina spiega come contribuire a questa esattezza e come il sito può servire la tua clientela.`,
    hotelsH2: `Hotel e strutture`,
    hotelsP1: `Ogni hotel su HotelsWithPets è presentato con la sua politica sugli animali: se accetta cani o gatti, l'eventuale supplemento, i limiti di taglia o peso, le condizioni particolari. Queste regole cambiano, e un dato superato danneggia la struttura quanto il viaggiatore.`,
    hotelsList: [
      `Una condizione di accesso che è cambiata (numero di animali, taglia, specie accettate)`,
      `Un supplemento per animale non più aggiornato`,
      `Un hotel presentato come pet-friendly quando non lo è più, o viceversa`,
    ],
    hotelsP2: `Se gestisci una struttura e un dato è inesatto, segnalalo con il modulo di contatto: aggiorniamo le schede a mano e leggiamo ogni messaggio. La correzione è gratuita e non chiede nulla in cambio.`,
    prosH2: `Veterinari, pensioni, dog sitter e toelettatori`,
    prosP1: `I tuoi clienti viaggiano con l'animale in vacanza o per lavoro, e ti pongono spesso le stesse domande pratiche. HotelsWithPets risponde per ogni destinazione.`,
    prosList: [
      `I veterinari locali, compresi i servizi di urgenza e di guardia`,
      `Le spiagge e i parchi dove gli animali sono ammessi, e le regole sul guinzaglio`,
      `I ristoranti e i dehors che accettano animali, e le regole dei trasporti`,
      `Le pensioni e i servizi di custodia sul posto`,
    ],
    prosP2: `Puoi consigliare il sito alla tua clientela che viaggia: è un riferimento pratico e gratuito, senza account da creare. E se noti un dato locale errato nella tua città, lo stesso modulo di contatto ci permette di correggerlo.`,
    tooollyEyebrow: `Per la tua attività`,
    tooollyTitle: `Software gestionali per veterinari`,
    tooollyBody: `Sei veterinario? Confronta i software gestionali per cliniche: cartella dell'animale, appuntamenti, promemoria vaccini, fatturazione e magazzino di farmacia. Il confronto è pubblicato da Tooolly, un sito dello stesso editore di HotelsWithPets.`,
    tooollyLink: `Confronta i software gestionali veterinari`,
    faqH2: `Domande frequenti`,
    faq: [
      { q: `Come segnalo un dato errato su un hotel?`, a: `Con il modulo di contatto. Indica l'hotel, la città e il dato da correggere. Aggiorniamo le schede a mano e rispondiamo.` },
      { q: `Comparire con il mio hotel o la mia pensione ha un costo?`, a: `Correggere o aggiornare la politica sugli animali di una struttura già presente è gratuito. HotelsWithPets è una guida editoriale indipendente, non una directory a pagamento.` },
      { q: `Posso consigliare HotelsWithPets ai miei clienti?`, a: `Sì, liberamente. Il sito è gratuito, consultabile senza account e pensato per chi viaggia con un animale. È un servizio utile per una clientela che viaggia.` },
      { q: `Il link a Tooolly è pubblicità?`, a: `No. Tooolly è un sito dello stesso editore, e lo indichiamo per trasparenza. Dietro questo link non c'è alcun pagamento; è una risorsa utile per i veterinari.` },
    ],
    updated: `dicembre 2026`,
    lang: `it`,
  },
}
