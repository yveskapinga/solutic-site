export type IconName =
  | "Briefcase"
  | "Settings"
  | "Server"
  | "Puzzle"
  | "Code2"
  | "GraduationCap"
  | "ShoppingCart";

export interface Service {
  id: string;
  icon: IconName;
  title: string;
  shortDescription: string;
  fullDescription: string;
}

export const services: Service[] = [
  {
    id: "gestion-projets",
    icon: "Briefcase",
    title: "Gestion des projets informatiques",
    shortDescription:
      "Sous-traitance complète de la planification à la livraison de vos projets IT.",
    fullDescription:
      "Nous offrons un service complet de sous-traitance dans la gestion des projets informatiques. Notre équipe expérimentée prend en charge la gestion complète de vos projets, de la planification initiale à la mise en œuvre finale. Nous travaillons en étroite collaboration avec votre entreprise pour comprendre vos besoins spécifiques et élaborer des stratégies personnalisées. Nous garantissons une gestion efficace, une livraison dans les délais impartis et des résultats de haute qualité.",
  },
  {
    id: "optimisation-processus",
    icon: "Settings",
    title: "Conseil en optimisation de processus",
    shortDescription:
      "Solutions informatiques personnalisées pour améliorer l'efficacité des PME.",
    fullDescription:
      "Nous proposons un service de conseil complet en optimisation des processus de travail pour les PME, en utilisant des solutions informatiques personnalisées. Notre équipe identifie les domaines qui peuvent bénéficier d'une optimisation et élabore des stratégies personnalisées pour les intégrer parfaitement dans vos processus existants. Cela se traduit par une amélioration significative de l'efficacité opérationnelle, une réduction des coûts et une augmentation de la productivité.",
  },
  {
    id: "gestion-services",
    icon: "Server",
    title: "Conseil en gestion des services IT",
    shortDescription:
      "Évaluation et amélioration de votre infrastructure et de vos services informatiques.",
    fullDescription:
      "Nous travaillons en étroite collaboration avec les entreprises pour évaluer et améliorer leurs services informatiques actuels. Nous réalisons une analyse approfondie de l'infrastructure, des processus et des outils en place afin d'identifier les axes d'amélioration. Notre objectif est d'augmenter l'efficacité opérationnelle, d'améliorer la sécurité des données, de réduire les coûts et d'optimiser les performances globales du système informatique.",
  },
  {
    id: "integration-systemes",
    icon: "Puzzle",
    title: "Intégration des systèmes d'information",
    shortDescription:
      "Connectez et harmonisez vos systèmes informatiques disparates.",
    fullDescription:
      "La mise en œuvre de l'intégration des systèmes d'information disparates au sein des entreprises est un processus complexe qui vise à relier et harmoniser les différents systèmes informatiques utilisés. SOLUTIC prend en charge l'identification des sources de données et des systèmes, puis conçoit des solutions sur mesure pour les connecter de manière efficace. L'objectif est d'optimiser l'utilisation des données, d'améliorer la communication entre les systèmes et de rationaliser les processus opérationnels.",
  },
  {
    id: "genie-logiciel",
    icon: "Code2",
    title: "Génie logiciel & logiciels sur mesure",
    shortDescription:
      "Conception, développement et déploiement d'applications web, mobiles et desktop.",
    fullDescription:
      "Le génie logiciel consiste à concevoir, développer, mettre en œuvre et entretenir des logiciels sur mesure adaptés aux besoins spécifiques des entreprises. SOLUTIC s'engage à comprendre en profondeur les besoins de ses clients et à concevoir des solutions logicielles précises. Cela inclut le développement d'applications web, mobiles ou de bureau, la création de systèmes de gestion de base de données et la conception de logiciels spécialisés. Nous intégrons des méthodologies agiles pour garantir flexibilité et réactivité.",
  },
  {
    id: "infogerance",
    icon: "Server",
    title: "Infogérance & gestion externalisée",
    shortDescription:
      "Surveillance, maintenance, sécurisation et optimisation de votre infrastructure IT.",
    fullDescription:
      "Nous travaillons dans l'infogérance pour la gestion des systèmes d'information des entreprises. Cela inclut la surveillance, la maintenance, la sécurisation et l'optimisation des infrastructures informatiques, ainsi que le support technique pour les utilisateurs. En déléguant la gestion de leur infrastructure à nos experts, les entreprises peuvent se concentrer sur leurs activités stratégiques tout en renforçant la fiabilité, la sécurité et la performance de leurs systèmes.",
  },
  {
    id: "formations",
    icon: "GraduationCap",
    title: "Formations informatiques",
    shortDescription:
      "Formations pratiques et personnalisées pour entreprises et professionnels.",
    fullDescription:
      "Les formations informatiques proposées par SOLUTIC couvrent un large éventail de sujets, de l'initiation aux outils informatiques aux formations avancées sur des technologies spécifiques. Elles peuvent être dispensées en présentiel, en ligne ou sous forme de sessions personnalisées. En choisissant les formations SOLUTIC, les entreprises et les professionnels bénéficient de formateurs qualifiés, de contenus pédagogiques actualisés et d'une approche pratique favorisant l'acquisition de compétences concrètes.",
  },
  {
    id: "accessoires",
    icon: "ShoppingCart",
    title: "Vente d'accessoires informatiques",
    shortDescription:
      "Équipements de haute qualité avec conseils personnalisés.",
    fullDescription:
      "Le service de vente d'accessoires informatiques que nous offrons comprend une gamme variée d'équipements de haute qualité : claviers, souris, imprimantes, dispositifs de stockage, câbles, sacoches pour ordinateurs portables, équipements de réseau, etc. SOLUTIC propose des conseils personnalisés pour aider les clients à choisir les accessoires les mieux adaptés à leurs besoins.",
  },
];

export const whyChooseUs = [
  {
    title: "Expertise locale",
    description:
      "Société congolaise basée à Lubumbashi, nous comprenons les réalités du marché local et les besoins des entreprises de la RDC.",
  },
  {
    title: "Solutions sur mesure",
    description:
      "Chaque entreprise est unique. Nous concevons des solutions parfaitement adaptées à vos défis et à vos objectifs.",
  },
  {
    title: "Accompagnement continu",
    description:
      "De l'analyse initiale au suivi après déploiement, nous restons à vos côtés pour garantir la réussite de vos projets.",
  },
  {
    title: "Innovation & qualité",
    description:
      "Nous intégrons les meilleures pratiques et technologies modernes pour des solutions performantes et évolutives.",
  },
];
