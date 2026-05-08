"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

// Aqui concentramos os textos da interface nos dois idiomas.
// Essa estratégia facilita a manutenção e evita textos soltos pelo componente.
const translations = {
  pt: {
    badge: "API de Herois",
    title: "Universo dos Herois",
    subtitle:
      "Um exemplo simples em Next.js com API completa, tema de herois e troca entre portugues e ingles usando flag no front.",
    button: "Ver os cards",
    sectionTitle: "Herois em destaque",
    sectionText:
      "Todos os herois possuem conteudo em portugues e ingles. Ao clicar na flag, a interface troca de idioma e salva a escolha no localStorage.",
    city: "Cidade",
    power: "Poder",
    team: "Equipe",
    quote: "Frase",
    apiTitle: "Rotas da API",
    footer: "Padrao em portugues, alternancia manual no front e persistencia local."
  },
  en: {
    badge: "Heroes API",
    title: "Heroes Universe",
    subtitle:
      "A simple Next.js example with a full API, hero theme, and Portuguese/English switching using a flag on the front end.",
    button: "View cards",
    sectionTitle: "Featured heroes",
    sectionText:
      "Every hero has content in Portuguese and English. Clicking the flag changes the interface language and saves the choice in localStorage.",
    city: "City",
    power: "Power",
    team: "Team",
    quote: "Catchphrase",
    apiTitle: "API routes",
    footer: "Portuguese is the default, the switch is controlled on the front end, and the choice is stored locally."
  }
};

// Cada opção do seletor guarda o idioma, o rótulo acessível e a bandeira exibida.
const localeOptions = [
  { value: "pt", label: "Português", flag: "🇧🇷" },
  { value: "en", label: "English", flag: "🇺🇸" }
];

export default function HomePage() {
  // O idioma começa em português por padrão, como pedido no projeto.
  const [locale, setLocale] = useState("pt");
  // O array de heróis será preenchido com os dados vindos da API.
  const [heroes, setHeroes] = useState([]);

  useEffect(() => {
    // Quando a página abre, tentamos recuperar o idioma salvo anteriormente.
    const savedLocale = window.localStorage.getItem("locale");

    if (savedLocale === "pt" || savedLocale === "en") {
      setLocale(savedLocale);
    }
  }, []);

  useEffect(() => {
    // Esta função busca os heróis da nossa API interna.
    async function loadHeroes() {
      const response = await fetch("/api/heroes");
      const data = await response.json();
      setHeroes(data.items || []);
    }

    // Chamamos a função uma vez quando o componente é carregado.
    loadHeroes();
  }, []);

  function changeLocale(nextLocale) {
    // Atualizamos o estado para trocar os textos na tela imediatamente.
    setLocale(nextLocale);
    // Também persistimos a escolha para manter o idioma após recarregar a página.
    window.localStorage.setItem("locale", nextLocale);
  }

  // "copy" representa o conjunto de textos do idioma atualmente selecionado.
  const copy = translations[locale];

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.topBar}>
          <span className={styles.badge}>{copy.badge}</span>
          <div className={styles.flagGroup}>
            {/* Usamos map para criar um botão para cada idioma disponível. */}
            {localeOptions.map((option) => (
              <button
                key={option.value}
                aria-label={option.label}
                className={`${styles.flagButton} ${
                  locale === option.value ? styles.flagButtonActive : ""
                }`}
                onClick={() => changeLocale(option.value)}
                type="button"
              >
                <span className={styles.flagEmoji}>{option.flag}</span>
                <span className={styles.flagText}>{option.value.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.headline}>
          <p className={styles.kicker}>Next.js + JavaScript + CSS Modules</p>
          <h1 className={styles.title}>{copy.title}</h1>
          <p className={styles.subtitle}>{copy.subtitle}</p>
          <a className={styles.cta} href="#heroes">
            {copy.button}
          </a>
        </div>
      </section>

      <section className={styles.section} id="heroes">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{copy.sectionTitle}</h2>
          <p className={styles.sectionText}>{copy.sectionText}</p>
        </div>

        <div className={styles.grid}>
          {/* Aqui cada herói vira um card na interface. */}
          {heroes.map((hero) => (
            <article className={styles.card} key={hero.id}>
              <div className={styles.imageWrap}>
                <img
                  alt={hero.name[locale]}
                  className={styles.image}
                  src={hero.image}
                />
                <div className={styles.imageOverlay} />
                <div
                  className={styles.colorBar}
                  style={{ backgroundColor: hero.color }}
                />
              </div>

              <div className={styles.content}>
                <div className={styles.cardTop}>
                  <h3 className={styles.name}>{hero.name[locale]}</h3>
                  <p className={styles.team}>{hero.team[locale]}</p>
                </div>

                {/* Repare que o mesmo objeto possui textos em pt e en.
                    Basta acessar hero.campo[locale] para exibir o idioma ativo. */}
                <p className={styles.description}>{hero.description[locale]}</p>

                <div className={styles.metaList}>
                  <p className={styles.metaItem}>
                    <span className={styles.label}>{copy.city}</span>
                    {hero.city[locale]}
                  </p>
                  <p className={styles.metaItem}>
                    <span className={styles.label}>{copy.power}</span>
                    {hero.power[locale]}
                  </p>
                  <p className={styles.metaItem}>
                    <span className={styles.label}>{copy.quote}</span>
                    {hero.catchphrase[locale]}
                  </p>
                </div>

                <blockquote className={styles.quote}>{hero.catchphrase[locale]}</blockquote>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.apiSection}>
        <h2 className={styles.sectionTitle}>{copy.apiTitle}</h2>
        <div className={styles.apiGrid}>
          {/* Esta área serve como guia visual para os alunos conhecerem as rotas CRUD. */}
          <code className={styles.apiItem}>GET /api/heroes</code>
          <code className={styles.apiItem}>POST /api/heroes</code>
          <code className={styles.apiItem}>GET /api/heroes/:id</code>
          <code className={styles.apiItem}>PUT /api/heroes/:id</code>
          <code className={styles.apiItem}>DELETE /api/heroes/:id</code>
        </div>
        <p className={styles.footer}>{copy.footer}</p>
      </section>
    </main>
  );
}
