import { useState } from "react";
import "../css/Blog.css";

export default function Blog() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const articles = [
    {
      id: 1,
      title: "Comment débloquer son premier Muscle-Up strict",
      excerpt: "Découvre les étapes techniques et les exercices de renforcement pour passer au-dessus de la barre.",
      content: "Le Muscle-Up est la figure emblématique du Street Workout. Bien plus qu'une simple traction, c'est une combinaison de force explosive, de technique et de coordination. Pour le réussir de manière stricte, c'est-à-dire sans utiliser l'élan des jambes (le fameux kipping), la préparation doit être minutieuse.\n\nTout d'abord, la force de tirage est fondamentale. Je recommande de maîtriser parfaitement les tractions explosives avant même de tenter la transition. L'objectif est de tirer si fort et si vite que la barre vient frapper le bas des pectoraux, voire le nombril. Des séries de tractions lestées ou de tractions sautées sont d'excellents moyens de développer cette explosivité en ciblant les fibres musculaires rapides.\n\nEnsuite, l'élément technique central est la 'false grip', ou prise en poignets cassés. En plaçant le poignet au-dessus de la barre dès le départ, on raccourcit considérablement la distance de transition. Cela demande une bonne souplesse et une grande force dans les avant-bras, ce qui peut être travaillé en se suspendant simplement avec cette prise pendant plusieurs séries de 15 à 30 secondes.\n\nLa phase de transition est souvent celle qui bloque psychologiquement et physiquement. Je conseille l'utilisation de bandes de résistance élastiques pour simuler le mouvement et habituer le système nerveux à la bascule des épaules par-dessus la barre. Il est crucial d'engager les abdominaux, de garder le corps gainé et de basculer le buste vers l'avant au sommet du tirage.\n\nEnfin, une fois au-dessus de la barre, il reste le dip strict sur barre droite. Si les dips aux barres parallèles sont bien maîtrisés au préalable, cette étape ne devrait être qu'une formalité. N'oublie pas de redescendre de manière très contrôlée pour travailler la phase excentrique, mémoriser le cheminement moteur et surtout prévenir les inflammations aux coudes.",
      category: "Figures",
      readTime: "1 min",
      date: "24 Fév 2026",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=800&q=80"
    },
    {
      id: 2,
      title: "Programme complet pour débuter le Street Workout",
      excerpt: "Pas besoin de salle. Voici comment construire une base solide avec des pompes, tractions et dips.",
      content: "Commencer le Street Workout peut sembler intimidant quand on voit des athlètes enchaîner des figures défiant la gravité sur les réseaux sociaux. Pourtant, la beauté de cette discipline réside dans son accessibilité totale : le poids du corps suffit pour se bâtir un physique athlétique, puissant et fonctionnel, sans aucun équipement coûteux.\n\nLa toute première étape est de construire une base de force solide à travers les mouvements fondamentaux. Je structure généralement un programme débutant autour de quatre piliers non négociables : les pompes (mouvements de poussée horizontale), les tractions (mouvements de tirage), les dips (poussée verticale) et le travail des jambes (squats et fentes).\n\nPour les pompes, l'accent absolu doit être mis sur l'amplitude complète et le gainage. La poitrine doit frôler le sol et les bras doivent être verrouillés en haut. Si le mouvement strict est trop difficile au début, je suggère de commencer avec les mains surélevées sur un banc ou un muret, plutôt que sur les genoux, pour mieux engager la sangle abdominale.\n\nLes tractions représentent souvent le plus grand défi initial. Les tractions australiennes (tirage horizontal sous une barre basse, les pieds au sol) sont l'exercice parfait pour préparer le dos, les rhomboïdes et les biceps. L'utilisation d'élastiques aide également à passer ses premières tractions verticales en toute sécurité tout en assimilant la bonne trajectoire.\n\nJe préconise une fréquence d'entraînement de 3 à 4 séances par semaine. Un format 'Full Body' (tout le corps travaillé à chaque séance) est idéal les premiers mois, avant de passer sur une répartition 'Push/Pull/Legs'. La clé de la progression n'est pas de s'épuiser à l'échec à chaque séance, mais d'appliquer le principe de surcharge progressive : rajouter une répétition, améliorer la forme, ou utiliser une variation légèrement plus complexe à chaque entraînement.",
      category: "Débutant",
      readTime: "1 min",
      date: "18 Fév 2026",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=800&q=80"
    },
    {
      id: 3,
      title: "Nutrition et Calisthénie : Sécher sans perdre sa force",
      excerpt: "Optimise tes macros pour devenir plus léger sur la barre tout en gardant une explosivité maximale.",
      content: "Dans le monde du Street Workout et de la gymnastique, la gravité est notre seule et unique résistance. Par conséquent, le rapport poids/puissance devient l'indicateur numéro un de la performance. Être trop lourd, même s'il s'agit de masse musculaire, rendra l'apprentissage de figures de levier comme le Front Lever, la Planche ou le Drapeau humain extrêmement difficile, car les lois de la physique sont implacables.\n\nL'objectif stratégique est donc de 'sécher' (perdre de la masse grasse superflue) tout en conservant, voire en augmentant, sa force nerveuse et sa densité musculaire. Pour y parvenir, l'alimentation joue un rôle à 70%. Je commence toujours par calculer mes besoins de maintien calorique (TDEE), puis j'applique un léger déficit, d'environ 300 à 500 calories maximum par jour. Un déficit trop agressif ferait inévitablement fondre la masse musculaire et chuter l'énergie lors des entraînements intenses.\n\nConcernant les macronutriments, les protéines sont la pierre angulaire de la récupération. Je vise environ 1.8 à 2.2 grammes de protéines par kilo de poids de corps pour assurer la réparation optimale des fibres musculaires détruites lors des séances sur les barres. Les sources maigres comme le poulet, le poisson blanc, le tofu, les œufs ou le skyr sont d'excellentes options quotidiennes.\n\nJe ne diabolise jamais les glucides, car ils sont le carburant exclusif des efforts explosifs et lactiques. Je préfère simplement les placer de manière stratégique : une portion généreuse de glucides complexes (flocons d'avoine, riz basmati, patates douces) autour de la fenêtre d'entraînement (avant et après) pour maximiser les stocks de glycogène. Le reste de la journée, je privilégie les légumes à fibres pour la satiété, la digestion et l'apport en micronutriments.\n\nEnfin, l'hydratation et le sommeil sont les compléments invisibles mais vitaux de la nutrition sportive. Sans 7 à 8 heures de sommeil réparateur et au moins 2.5 à 3 litres d'eau par jour, même la diète la plus millimétrée ne donnera pas les résultats escomptés pour transformer sa composition corporelle.",
      category: "Nutrition",
      readTime: "1 min",
      date: "10 Fév 2026",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80"
    },
    {
      id: 4,
      title: "Maîtriser le Front Lever : Les progressions indispensables",
      excerpt: "Du Tuck au Full Front Lever, voici la méthode pas à pas pour renforcer ton gainage extrême.",
      content: "Le Front Lever est sans l'ombre d'un doute l'une des figures statiques les plus convoitées, respectées et esthétiques du Street Workout. Maintenir son corps parfaitement parallèle au sol, face vers le haut, demande une force colossale et très spécifique dans le grand dorsal, les deltoïdes postérieurs, les bras, ainsi qu'un gainage abdominal profond capable de verrouiller le bassin.\n\nL'erreur la plus commune et la plus frustrante est d'essayer de tenir la position complète (Full Front Lever) beaucoup trop tôt dans son parcours. Cela mène inévitablement à une mauvaise forme (dos courbé, hanches tombantes, bras pliés) et à des blessures tenaces. Je recommande une approche méthodique, froide et calculée, basée sur les progressions géométriques pour réduire l'effet de levier.\n\nLa première véritable étape fondatrice est le 'Tuck Front Lever'. Genoux regroupés fermement contre la poitrine, bras parfaitement tendus, le but est de garder le dos plat et parallèle au sol. Une fois cette position maîtrisée sans tremblement pendant 30 secondes, on peut transiter vers le 'Advanced Tuck', où l'on éloigne lentement les genoux jusqu'à former un angle de 90 degrés avec les hanches. L'intensité sur les dorsaux est décuplée.\n\nLe cap supérieur est le 'Straddle Front Lever' (jambes écartées). Plus les jambes sont écartées, plus le centre de gravité se rapproche du point d'appui (les épaules), rendant le levier plus gérable. C'est ici que le véritable travail d'athlète commence. Je conseille d'intégrer massivement des exercices dynamiques en parallèle pour construire la force pure : les 'Front Lever Raises' (monter le corps de la verticale à l'horizontale en gardant le corps droit) et les tirages bras tendus avec de gros élastiques.\n\nUn autre exercice accessoire redoutable que j'utilise tout le temps est le 'Dragon Flag', le fameux mouvement de gainage popularisé par Bruce Lee. Il forge une sangle abdominale en béton armé, ce qui est l'assurance-vie pour empêcher le bassin de s'affaisser lors de la transition finale vers le Full Front Lever. Il faut s'armer de patience : débloquer un beau Front Lever propre demande généralement entre 6 et 18 mois d'entraînement spécifique.",
      category: "Figures",
      readTime: "1 min",
      date: "05 Fév 2026",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80"
    },
    {
      id: 5,
      title: "Les erreurs qui ruinent tes articulations aux Dips",
      excerpt: "Protège tes épaules et tes coudes en corrigeant ces défauts fréquents sur les barres parallèles.",
      content: "Les Dips aux barres parallèles sont souvent considérés, à juste titre, comme le 'squat du haut du corps'. C'est un exercice polyarticulaire roi pour développer l'épaisseur massive des pectoraux, la force de poussée des triceps et la stabilité de la ceinture scapulaire. Cependant, c'est aussi le mouvement qui envoie historiquement le plus de pratiquants de Street Workout et de musculation chez l'ostéopathe ou le kiné.\n\nLe premier problème majeur que j'observe sur les parcs est le manque total de contrôle et de dépression scapulaire. En position haute, beaucoup de personnes relâchent la tension et laissent leurs épaules remonter passivement vers leurs oreilles. Cela crée un conflit sous-acromial catastrophique à chaque répétition. Je m'efforce toujours de pousser activement et volontairement sur les barres à la fin du mouvement pour éloigner mes épaules de mon cou, engageant ainsi puissamment les trapèzes inférieurs et sécurisant l'articulation entière.\n\nL'amplitude du mouvement est un autre sujet de grand débat. Descendre le plus bas possible n'est absolument pas une obligation, et c'est même souvent une très mauvaise idée. Si la mobilité intrinsèque de l'épaule ne le permet pas, la tête de l'humérus va être forcée de rouler vers l'avant (anterior glide), créant une tension immense et anormale sur la capsule articulaire, les ligaments et les tendons du biceps. Ma règle d'or personnelle : je descends de manière contrôlée jusqu'à ce que mon épaule soit à la hauteur exacte de mon coude, ou très légèrement en dessous, mais je n'étire jamais l'articulation au-delà de sa zone de confort naturelle.\n\nL'inclinaison du buste détermine directement le muscle qui fera le plus de travail. Pour cibler majoritairement les faisceaux inférieurs et moyens des pectoraux, je penche mon torse vers l'avant, je regarde vers le sol, et je laisse mes coudes s'écarter très légèrement. Pour isoler au maximum les triceps, je garde le regard droit, le buste le plus vertical possible, et je force mes coudes à raser mes côtes tout au long de la poussée.\n\nEnfin, l'échauffement spécifique ne doit jamais être bâclé. Avant d'attaquer des séries de dips lourdes, explosives ou lestées avec une ceinture, je prends toujours 5 à 10 minutes pour chauffer mes poignets avec des rotations, mobiliser mes coudes, et effectuer quelques séries légères de pompes déclinées ou de poussées avec un élastique fin pour lubrifier les articulations et préparer le système nerveux central.",
      category: "Prévention",
      readTime: "1 min",
      date: "28 Jan 2026",
      image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80"
    },
    {
      id: 6,
      title: "Routine de mobilité pour athlètes urbains",
      excerpt: "Augmente ton amplitude de mouvement pour des squats profonds et des épaules en pleine santé.",
      content: "Dans l'univers du Street Workout, l'attention est presque exclusivement portée sur la force pure, l'hypertrophie musculaire, l'endurance sur les barres et la réalisation de figures spectaculaires. Pourtant, je constate avec l'expérience que la grande majorité des plateaux de progression insurmontables et des blessures chroniques (tendinites, douleurs articulaires) proviennent d'un seul et unique facteur négligé : le manque cruel de mobilité.\n\nIl est crucial de comprendre que la mobilité n'est pas simplement de la souplesse passive (la capacité d'un muscle à s'allonger sous la contrainte). La vraie mobilité est la flexibilité combinée au contrôle moteur, c'est-à-dire la force active générée dans cette amplitude maximale. Avoir des épaules extrêmement mobiles et fortes est absolument vital pour réussir un Handstand (équilibre sur les mains) parfaitement droit sans cambrer le dos, pour débloquer un Back Lever confortable, ou pour assurer une transition fluide et sans douleur lors d'un Muscle-Up.\n\nPour la ceinture scapulaire et le haut du corps, ma routine d'entretien intègre systématiquement des 'dislocations d'épaules'. J'utilise un manche à balai léger ou une grande bande élastique que je passe d'avant en arrière par-dessus ma tête, en gardant les bras le plus tendus possible et en resserrant la prise au fil des semaines. Je pratique également beaucoup le mouvement du 'Skin the Cat' aux anneaux de gymnastique, qui est un exercice tout simplement exceptionnel pour étirer en profondeur l'avant de l'épaule, les pectoraux et les biceps tout en les maintenant sous tension active.\n\nPour le bas du corps, la mobilité globale des hanches et la dorsiflexion des chevilles sont des éléments capitaux, même pour un athlète qui travaille exclusivement au poids du corps. La maîtrise du 'Pistol Squat' (squat complet sur une seule jambe) exige une souplesse de cheville très supérieure à la moyenne. Je m'impose de passer au moins 5 à 10 minutes par jour en position de squat profond naturel (le fameux 'ass-to-grass' ou squat asiatique), le dos droit, la poitrine sortie et les talons fermement ancrés au sol, pour rééduquer mon corps à cette posture de repos archaïque.\n\nJe recommande fortement d'intégrer des routines d'étirements dynamiques (rotations articulaires contrôlées, balancements) pendant la phase d'échauffement pour préparer les tissus. À l'inverse, je réserve les étirements statiques longs, profonds et passifs (maintenus plus de 45 à 60 secondes) pour les jours de repos complets ou bien après la séance, afin de détendre le système nerveux et de ne pas réduire la capacité contractile et explosive des fibres musculaires juste avant de monter sur les barres.",
      category: "Débutant",
      readTime: "1 min",
      date: "15 Jan 2026",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80"
    }
  ];

  const categories = ["Tous", "Débutant", "Figures", "Nutrition", "Prévention"];

  const filteredArticles = activeFilter === "Tous" 
    ? articles 
    : articles.filter(article => article.category === activeFilter);

  if (selectedArticle) {
    return (
      <div className="blog-container article-open">
        <button className="back-btn" onClick={() => setSelectedArticle(null)}>
          ← Retour aux articles
        </button>
        
        <article className="full-article">
          <img src={selectedArticle.image} alt={selectedArticle.title} className="full-article-img" />
          <div className="full-article-content">
            <span className="card-category">{selectedArticle.category}</span>
            <h1 className="full-article-title">{selectedArticle.title}</h1>
            <div className="card-meta">
              <span>📅 {selectedArticle.date}</span>
              <span>⏱ Temps de lecture : {selectedArticle.readTime}</span>
            </div>
            <p className="full-article-text">{selectedArticle.content}</p>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <header className="blog-header">
        <h1>Le Blog <span className="highlight">Street Workout</span></h1>
        <p>Conseils, tutoriels et nutrition pour dépasser tes limites.</p>
      </header>

      <div className="blog-filters">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-btn ${activeFilter === category ? "active" : ""}`}
            onClick={() => setActiveFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="blog-grid">
        {filteredArticles.map(article => (
          <article key={article.id} className="blog-card" onClick={() => setSelectedArticle(article)}>
            <div className="card-image-wrapper">
              <img src={article.image} alt={article.title} className="card-image" />
              <span className="card-category">{article.category}</span>
            </div>
            
            <div className="card-content">
              <div className="card-meta">
                <span>📅 {article.date}</span>
                <span>⏱ {article.readTime}</span>
              </div>
              
              <h2 className="card-title">{article.title}</h2>
              <p className="card-excerpt">{article.excerpt}</p>
              
              <button className="read-more-btn">Lire l'article →</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}