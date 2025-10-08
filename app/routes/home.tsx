import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
========================================================= */
export function meta({}: Route.MetaArgs) {
  const title = "I Love Mythology | Gods, Legends & Folklore of the World";
  const description =
    "Explore Greek, Norse, Egyptian, Hindu, Celtic, Chinese, and Japanese myths. Learn about gods, heroes, festivals, symbolic creatures, and ancient stories retold for curious readers and students.";
  const url = "https://ilovemythology.com/";

  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "mythology",
        "pantheon gods",
        "Greek heroes",
        "Norse sagas",
        "Egyptian legends",
        "Hindu epics",
        "Celtic folklore",
        "mythical creatures",
        "festivals and rituals",
        "symbolism in myths",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#5b3a1c" }, // earthy brown accent
  ];
}

export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* =========================================================
   UI
========================================================= */
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-xl border border-yellow-400 bg-[#fdf6e3] p-5 shadow-sm ${className}`}
  >
    {children}
  </div>
);

/* =========================================================
   PAGE
========================================================= */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "I Love Mythology",
        url: "https://ilovemythology.com/",
        description:
          "A curated guide to gods, heroes, legendary beasts, rituals, and symbolic stories from the world’s mythologies.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which mythologies are covered?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We cover Greek, Roman, Norse, Egyptian, Mesopotamian, Hindu, Buddhist, Celtic, Chinese, Japanese, Aztec, Mayan, African, Slavic, and Polynesian mythologies.",
            },
          },
          {
            "@type": "Question",
            name: "What is the hero’s journey?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The hero’s journey is a recurring pattern identified by Joseph Campbell-call to adventure, trials, ordeal, and return-seen in stories of Hercules, Odysseus, Gilgamesh, Rama, and more.",
            },
          },
          {
            "@type": "Question",
            name: "What festivals or rituals stem from myths?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Greek Panathenaia, Roman Saturnalia, Hindu Navratri, Egyptian Opet festival, Japanese Setsubun, and Celtic Samhain are examples of cultural rituals tied to mythic traditions.",
            },
          },
          {
            "@type": "Question",
            name: "What symbolism do myths use?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Myths often use animals, colors, numbers, and celestial events as symbols-like lotus for purity, ravens for prophecy, lightning for divine power, and rivers as boundaries between worlds.",
            },
          },
          {
            "@type": "Question",
            name: "Which legendary creatures can I learn about?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We profile dragons, phoenixes, unicorns, griffins, kraken, selkies, kitsune, frost giants, nagas, tengu, and many more.",
            },
          },
          {
            "@type": "Question",
            name: "Is this site student-friendly?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Articles include pronunciations, quick charts, timelines, and plain-language summaries ideal for students, teachers, and writers.",
            },
          },
          {
            "@type": "Question",
            name: "Are sources cited?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Entries link to classical texts like Homer’s Iliad, the Poetic Edda, Kojiki, Ramayana, Popol Vuh, and modern academic commentaries for reference.",
            },
          },
          {
            "@type": "Question",
            name: "Is there a newsletter?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Sign up for weekly mythic spotlights, creature profiles, symbolism explainers, and seasonal festival calendars.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-[#fdfaf3] text-[#2c2c2c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* TOP BAR */}
      <div className="w-full border-b border-yellow-300 bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-2 text-sm text-[#5b3a1c]">
          Explore myths across cultures • Last updated{" "}
          {new Date(nowISO).toLocaleDateString()}
        </div>
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#5b3a1c]">
              Discover Gods, Heroes & Ancient Legends
            </h1>
            <p className="text-lg leading-relaxed">
              Journey into the tales of <strong>pantheon gods</strong>,{" "}
              <strong>hero quests</strong>, <strong>festivals</strong>, and{" "}
              <strong>mythic creatures</strong> that shaped cultures across
              history.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#pantheons"
                className="rounded-lg border border-yellow-500 bg-white px-4 py-2 text-[#5b3a1c] shadow-sm hover:bg-yellow-100"
              >
                Explore Pantheons
              </a>
              <a
                href="#creatures"
                className="rounded-lg border border-yellow-500 bg-white px-4 py-2 text-[#5b3a1c] shadow-sm hover:bg-yellow-100"
              >
                Meet Creatures
              </a>
            </div>
          </div>
          <Card>
            <h2 className="text-base font-semibold text-[#5b3a1c]">
              Site Highlights
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-[#2c2c2c] sm:grid-cols-2">
              <li>⚡ Pantheon charts & god profiles</li>
              <li>📜 Heroic journeys explained</li>
              <li>🐉 Legendary creatures & beasts</li>
              <li>🎉 Festival origins & rituals</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* PANTHEONS */}
      <section id="pantheons" className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Major Pantheons We Cover
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">
              Greek & Roman
            </h3>
            <p className="text-sm">
              Learn about Zeus, Hera, Poseidon, Athena, and the myths that
              shaped Western literature.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">Norse</h3>
            <p className="text-sm">
              Meet Odin, Thor, Loki, Freyja, and the epic sagas of Asgard and
              Ragnarok.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">Egyptian</h3>
            <p className="text-sm">
              Explore Ra, Isis, Osiris, Anubis, and underworld journeys of the
              Nile kingdom.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">Hindu</h3>
            <p className="text-sm">
              Dive into Vishnu’s avatars, Shiva’s tandava, Durga’s legends, and
              the Mahabharata & Ramayana.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">
              Japanese & Chinese
            </h3>
            <p className="text-sm">
              Discover Amaterasu, Susanoo, Sun Wukong, dragons, fox spirits, and
              festival myths.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">
              Celtic & Others
            </h3>
            <p className="text-sm">
              From Morrigan and Cú Chulainn to Aztec, Mayan, Slavic, and African
              gods and heroes.
            </p>
          </Card>
        </div>
      </section>

      {/* CREATURES */}
      <section id="creatures" className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Mythical Creatures & Legendary Beasts
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">Dragons</h3>
            <p className="text-sm">
              From European fire-breathers to wise Eastern lung dragons and sea
              serpents.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">
              Phoenix & Firebirds
            </h3>
            <p className="text-sm">
              Birds of rebirth and immortality from Greek, Slavic, and Chinese
              lore.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">
              Shape-Shifters
            </h3>
            <p className="text-sm">
              Kitsune, selkies, werewolves, tanuki, and other creatures who
              change forms.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">
              Underworld Guardians
            </h3>
            <p className="text-sm">
              Cerberus, Anubis’ jackals, Aztec Xolotl, and other guides of the
              afterlife.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">
              Water Beings
            </h3>
            <p className="text-sm">
              Mermaids, sirens, kelpies, and river spirits haunting ancient
              shores.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-[#5b3a1c]">
              Giants & Titans
            </h3>
            <p className="text-sm">
              Frost giants of Norse myth, Greek titans, and mountain spirits of
              legend.
            </p>
          </Card>
        </div>
      </section>

      {/* EXTRA CONTENT ABOVE FAQ */}
      <section
        id="festivals"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8"
      >
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Festivals & Rituals Inspired by Myths
        </h2>
        <p>
          Many modern holidays trace their roots to ancient mythic rituals and
          seasonal festivals.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>🎉 Panathenaia of Athens honoring Athena with music and games</li>
          <li>
            🔥 Celtic Samhain harvest festival inspiring Halloween traditions
          </li>
          <li>🪷 Hindu Navratri celebrating the nine forms of Durga</li>
          <li>
            🎭 Roman Saturnalia feasts with gift-giving and role reversals
          </li>
          <li>🦊 Japanese Setsubun bean-throwing to drive away oni demons</li>
        </ul>
      </section>

      <section
        id="hero-journey"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8"
      >
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Understanding the Hero’s Journey
        </h2>
        <p>
          The hero’s journey is a universal pattern of adventure and
          transformation found in myths around the world:
        </p>
        <ol className="list-decimal list-inside space-y-1">
          <li>🚪 Call to Adventure – leaving the familiar world</li>
          <li>🧙‍♂️ Meeting the Mentor – guidance and gifts</li>
          <li>⚔️ Trials and Allies – facing tests and helpers</li>
          <li>🏆 Ordeal and Reward – climactic challenge or treasure</li>
          <li>🏡 Return Transformed – sharing wisdom with the community</li>
        </ol>
        <p>
          Seen in stories of Hercules, Odysseus, Gilgamesh, Rama, and many epic
          folk heroes.
        </p>
      </section>

      <section
        id="symbolism"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8"
      >
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Symbolism Hidden in Ancient Myths
        </h2>
        <p>
          Myths often use symbols to explain nature’s mysteries and moral
          lessons:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>⚡ Lightning – divine wrath or sudden revelation</li>
          <li>🌊 Rivers – thresholds between the worlds of living and dead</li>
          <li>
            🪷 Lotus – purity rising from murky waters in Hindu & Buddhist lore
          </li>
          <li>🐍 Serpents – dual meaning of danger and rebirth</li>
          <li>
            🐦 Ravens – prophecy, wisdom, and omens in Norse and Celtic stories
          </li>
        </ul>
      </section>

      {/* CREATION MYTHS SECTION */}
      <section
        id="creation-myths"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8"
      >
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Creation Myths of the World
        </h2>
        <p className="text-[#2c2c2c] leading-relaxed">
          Every culture has a story about how the universe began. These myths
          reveal each civilization’s view of nature, gods, and humanity’s place
          in the cosmos:
        </p>
        <ul className="list-disc list-inside space-y-1 text-[#2c2c2c]">
          <li>
            🌌 Greek story of Chaos birthing Gaia, Nyx, and primordial deities
          </li>
          <li>
            🌊 Norse tale of Ginnungagap and Ymir’s body forming the world
          </li>
          <li>☀️ Egyptian myth of Ra emerging from the cosmic waters of Nun</li>
          <li>🌿 Aztec legend of successive “Five Suns” eras and sacrifices</li>
          <li>
            🌺 Polynesian creation of sky-father Rangi and earth-mother Papa
          </li>
        </ul>
      </section>

      {/* UNDERWORLD SECTION */}
      <section
        id="underworld"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8"
      >
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Underworlds & Afterlife Beliefs
        </h2>
        <p className="text-[#2c2c2c] leading-relaxed">
          Myths often describe journeys after death to explain morality and
          honor. Explore how ancient people imagined the realms beyond life:
        </p>
        <ul className="list-disc list-inside space-y-1 text-[#2c2c2c]">
          <li>
            🏛️ Greek Hades with rivers Styx and Lethe, ruled by Hades and
            Persephone
          </li>
          <li>
            ⚖️ Egyptian Duat with Anubis weighing the heart against the feather
            of Ma’at
          </li>
          <li>🪷 Hindu Naraka realms for purging sins before rebirth</li>
          <li>❄️ Norse Helheim, home to souls who did not die in battle</li>
          <li>🔥 Aztec Mictlán, a nine-level journey guided by Xolotl</li>
        </ul>
      </section>

      {/* FAMOUS HEROES SECTION */}
      <section
        id="famous-heroes"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8"
      >
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Famous Heroes & Heroines
        </h2>
        <p className="text-[#2c2c2c] leading-relaxed">
          Legendary heroes embody bravery, cleverness, and sacrifice. Their
          stories teach lessons that remain timeless:
        </p>
        <ul className="list-disc list-inside space-y-1 text-[#2c2c2c]">
          <li>🦁 Hercules and his Twelve Labors in Greek mythology</li>
          <li>🏹 Arjuna’s duty and valor in the Mahabharata</li>
          <li>🚢 Odysseus’ long voyage home in the Odyssey</li>
          <li>🪓 Thor the thunder-wielding protector of humanity</li>
          <li>👑 Queen Makeda (Sheba) and legendary wisdom journeys</li>
        </ul>
      </section>

      {/* CULTURAL IMPACT SECTION */}
      <section
        id="cultural-impact"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8"
      >
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Cultural Impact of Ancient Myths
        </h2>
        <p className="text-[#2c2c2c] leading-relaxed">
          Myths still influence modern literature, movies, festivals, and even
          brand logos. Learn how ancient symbols live on today:
        </p>
        <ul className="list-disc list-inside space-y-1 text-[#2c2c2c]">
          <li>🎬 Greek hero arcs inspire blockbuster stories like Star Wars</li>
          <li>🎭 Theater masks trace back to Dionysian rituals in Greece</li>
          <li>
            🌉 Architectural motifs like columns and temple gates worldwide
          </li>
          <li>✨ Constellation names such as Orion, Andromeda, Pegasus</li>
          <li>🔱 Modern brands using mythic figures like Hermes or Nike</li>
        </ul>
      </section>

      {/* SEO-RICH LONGFORM CONTENT */}
      <section
        id="mythology-longform"
        className="mx-auto max-w-7xl px-4 py-12 space-y-12"
      >
        {/* INTRO */}
        <div>
          <h2 className="text-3xl font-bold text-[#5b3a1c]">
            The Enduring Power of Mythology
          </h2>
          <p className="text-[#2c2c2c] leading-relaxed">
            Mythology is more than a collection of old stories. Across
            continents and centuries, myths have served as cultural
            roadmaps-explaining the origins of the world, the forces of nature,
            the triumph of heroes, and humanity’s search for meaning. By
            studying
            <strong>
              {" "}
              Greek, Norse, Egyptian, Hindu, Celtic, Japanese, Chinese, Aztec,
              Mayan, Mesopotamian, and African myths
            </strong>
            , we uncover shared archetypes: creators and destroyers, tricksters
            and mentors, monsters and guardians of the underworld.
          </p>
          <p className="text-[#2c2c2c] leading-relaxed">
            These narratives have inspired literature, art, music, festivals,
            architecture, philosophy, and even space-age brand names.
            Understanding mythology helps students, writers, and history
            enthusiasts recognize how legends influence everything from
            political symbols to blockbuster movies.
          </p>
        </div>

        {/* CREATION MYTHS */}
        <div>
          <h3 className="text-2xl font-semibold text-[#5b3a1c]">
            Creation Myths that Shaped Civilizations
          </h3>
          <p className="text-[#2c2c2c] leading-relaxed">
            Nearly every civilization began with a{" "}
            <strong>creation myth</strong> that reflected its natural
            environment and core beliefs. The{" "}
            <strong>Greek myth of Chaos</strong>
            tells how Gaia, Nyx, and other primordial deities emerged from a
            void to shape the cosmos. <strong>Norse cosmology</strong> begins
            with the icy gap of Ginnungagap where the giant Ymir’s body became
            the earth, sea, and sky. <strong>Egyptian myths</strong>
            describe the god Ra rising from the watery chaos of Nun to bring
            forth light, while the <strong>Aztecs</strong> envisioned a universe
            sustained through five successive suns and cycles of destruction and
            renewal.
          </p>
          <p className="text-[#2c2c2c] leading-relaxed">
            Polynesian legends of Rangi and Papa speak of sky-father and
            earth-mother separated by their children to let light reach the
            world. These stories often feature
            <strong>
              {" "}
              symbolic elements like cosmic eggs, primordial oceans, or sacred
              mountains
            </strong>
            , expressing humanity’s effort to explain creation before the age of
            science.
          </p>
        </div>

        {/* HERO’S JOURNEY */}
        <div>
          <h3 className="text-2xl font-semibold text-[#5b3a1c]">
            The Hero’s Journey Across Cultures
          </h3>
          <p className="text-[#2c2c2c] leading-relaxed">
            The pattern of the <strong>hero’s journey</strong>, described by
            scholar Joseph Campbell, appears in stories worldwide-proof that
            people everywhere resonate with the struggle, transformation, and
            return of a champion. In Greece,
            <strong> Hercules</strong> faces twelve impossible labors to atone
            for tragedy.
            <strong> Odysseus</strong> wanders for years across sea monsters and
            temptations to return home. In Mesopotamia,{" "}
            <strong>Gilgamesh</strong> seeks the secret of immortality; in
            India, <strong>Rama</strong> rescues Sita after a long exile; in
            Japan, <strong>Momotarō</strong> the peach-boy sets out to defeat
            island ogres.
          </p>
          <p className="text-[#2c2c2c] leading-relaxed">
            These tales often follow recognizable stages: the{" "}
            <strong>call to adventure</strong>,
            <strong> meeting the mentor</strong>,{" "}
            <strong>trials and allies</strong>,
            <strong> ordeal and reward</strong>, and the{" "}
            <strong>return transformed</strong>. Modern novels and films-Star
            Wars, The Lion King, Moana-still use this mythic arc to captivate
            audiences.
          </p>
        </div>

        {/* UNDERWORLD & AFTERLIFE */}
        <div>
          <h3 className="text-2xl font-semibold text-[#5b3a1c]">
            Underworld Journeys & Afterlife Beliefs
          </h3>
          <p className="text-[#2c2c2c] leading-relaxed">
            Myths provide insight into how ancient peoples viewed{" "}
            <strong>death, morality, and cosmic justice</strong>. The Greeks
            described <strong>Hades</strong>, a shadowy realm beyond the rivers
            Styx and Lethe. Egyptians envisioned the soul passing through
            <strong> Duat</strong> where Anubis weighed the heart against the
            feather of Ma’at. Norse legends send the honored dead to{" "}
            <strong>Valhalla</strong> or the quiet
            <strong> Helheim</strong>, while Aztec tradition speaks of the
            nine-level
            <strong> Mictlán</strong> journey guided by the dog-god Xolotl.
          </p>
          <p className="text-[#2c2c2c] leading-relaxed">
            These journeys reflect cultural values: courage in battle, purity of
            heart, ritual offerings, or the hope of rebirth in cycles of nature.
          </p>
        </div>

        {/* SYMBOLISM */}
        <div>
          <h3 className="text-2xl font-semibold text-[#5b3a1c]">
            Powerful Symbols in Myths
          </h3>
          <p className="text-[#2c2c2c] leading-relaxed">
            Symbols give myths layers of meaning: the <strong>lotus</strong>{" "}
            that blooms from muddy water to represent purity and enlightenment
            in Hindu-Buddhist lore; the
            <strong> serpent</strong> as both a threat and a sign of renewal in
            Greek, Mesoamerican, and African traditions; the{" "}
            <strong>raven</strong> as a messenger of prophecy in Norse and
            Celtic stories; <strong>lightning</strong> for sudden inspiration or
            divine wrath in tales of Zeus, Perun, and Indra. Recognizing these
            motifs enriches modern storytelling and world-building.
          </p>
        </div>

        {/* FESTIVALS & CULTURE */}
        <div>
          <h3 className="text-2xl font-semibold text-[#5b3a1c]">
            Festivals, Rituals & Living Traditions
          </h3>
          <p className="text-[#2c2c2c] leading-relaxed">
            Mythic traditions remain alive in seasonal celebrations. The{" "}
            <strong>Greek Panathenaia</strong> honored Athena with parades and
            games. <strong>Roman Saturnalia</strong> brought gift-giving and
            temporary role reversals. The
            <strong> Celtic Samhain</strong> harvest rite evolved into Halloween
            customs.
            <strong> Hindu Navratri</strong> venerates goddess Durga’s nine
            forms, while
            <strong> Japanese Setsubun</strong> uses bean-throwing to chase out
            demons each spring. These observances blend agricultural cycles with
            spiritual symbolism, linking modern festivals to ancient mythic
            calendars.
          </p>
        </div>

        {/* CREATURES */}
        <div>
          <h3 className="text-2xl font-semibold text-[#5b3a1c]">
            Creatures of Legend
          </h3>
          <p className="text-[#2c2c2c] leading-relaxed">
            Legendary creatures often embody natural forces or human fears:{" "}
            <strong>dragons</strong>
            guarding treasure or rivers, <strong>phoenix</strong> birds of
            rebirth rising from ashes, <strong>griffins</strong> protecting gold
            in mountains, <strong>mermaids and sirens</strong> luring sailors at
            sea, <strong>kitsune</strong> fox spirits shape-shifting between
            benevolence and trickery. Cataloguing these beings reveals recurring
            archetypes of guardians, tricksters, healers, and destroyers across
            civilizations.
          </p>
        </div>

        {/* CULTURAL IMPACT */}
        <div>
          <h3 className="text-2xl font-semibold text-[#5b3a1c]">
            Cultural Impact of Ancient Myths
          </h3>
          <p className="text-[#2c2c2c] leading-relaxed">
            Ancient myths continue to influence{" "}
            <strong>
              literature, film, architecture, brand names, and even astronomy
            </strong>
            . The star constellations Orion, Andromeda, and Pegasus carry Greek
            hero names into the night sky. Sportswear giant
            <strong> Nike</strong> references the Greek goddess of victory.
            Architectural columns recall the temples of Athens, while storylines
            in fantasy novels, superhero comics, and Hollywood blockbusters
            follow mythic arcs of heroism and sacrifice. Recognizing these links
            gives students and creators a deeper cultural context for today’s
            media.
          </p>
        </div>

        {/* CONCLUSION */}
        <div>
          <h3 className="text-2xl font-semibold text-[#5b3a1c]">
            Why Studying Mythology Matters
          </h3>
          <p className="text-[#2c2c2c] leading-relaxed">
            Learning about world mythology encourages{" "}
            <strong>
              cultural literacy, storytelling skills, symbolic thinking, and
              ethical reflection
            </strong>
            . Teachers can use myths to introduce literature and history;
            writers and game designers mine them for world-building inspiration;
            travelers find deeper meaning visiting temples, monuments, and
            festival sites. At its heart, mythology reveals the timeless hopes,
            fears, and wisdom shared by humanity.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-bold text-[#5b3a1c]">
          Frequently Asked Questions
        </h2>
        <dl className="mt-6 space-y-6">
          {(jsonLd["@graph"][1].mainEntity ?? []).map((q: any, i: number) => (
            <div key={i}>
              <dt className="font-semibold text-[#5b3a1c]">{q.name}</dt>
              <dd className="mt-1">{q.acceptedAnswer.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-yellow-400 bg-[#fffdf7] py-6 text-center text-sm text-[#5b3a1c]">
        © {new Date().getFullYear()} I Love Mythology • A curated journey into
        the world’s myths
      </footer>
    </main>
  );
}
