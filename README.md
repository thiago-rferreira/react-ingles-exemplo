# React Ingles

Projeto simples em `Next.js` com tema de heróis, criado para fins de estudo em sala de aula. A aplicação mostra uma lista de heróis em formato de cards, possui API CRUD completa e suporte a dois idiomas: português e inglês.

O idioma padrão é português. No front-end, o aluno pode alternar entre `PT` e `EN` pelas bandeiras, e a escolha fica salva no `localStorage`.

Se esse material te ajudar, deixa uma estrela no repositório. Vai ajudar bastante e ainda dá aquela moral hihi.

## O que este projeto ensina

- Estrutura básica de um projeto com `Next.js`
- Uso de `App Router`
- Criação de rotas de API com `GET`, `POST`, `PUT` e `DELETE`
- Renderização de listas com `map`
- Troca de idioma no front-end
- Persistência simples com `localStorage`
- Organização de estilos com `CSS Modules`

## Tecnologias

- `Next.js`
- `React`
- `JavaScript`
- `CSS Modules`

## Como rodar o projeto

1. Instale as dependências:

```bash
npm install
```

2. Rode o servidor de desenvolvimento:

```bash
npm run dev
```

3. Abra no navegador:

```bash
http://localhost:3000
```

## Build de produção

Para gerar a build:

```bash
npm run build
```

Para iniciar em modo produção:

```bash
npm run start
```

## Funcionalidades

- Tela inicial com tema de heróis
- Cards com imagem fixa para todos os heróis
- Conteúdo em português e inglês
- Seletor de idioma com bandeiras
- Idioma padrão em português
- Persistência do idioma escolhido no `localStorage`
- API CRUD completa para heróis

## Estrutura principal

```text
app/
  api/
    heroes/
      route.js
      [id]/route.js
  globals.css
  layout.js
  page.js
  page.module.css

lib/
  heroes.js
  hero-validation.js
```

## Como funciona o idioma

Cada herói possui campos com duas versões de texto:

```js
name: {
  pt: "Solara",
  en: "Solara"
}
```

No front-end, a aplicação usa o idioma ativo para exibir o conteúdo correto:

```js
hero.name[locale]
```

Quando o usuário clica em uma bandeira:

- o estado do idioma é atualizado
- a interface troca os textos
- a escolha é salva no `localStorage`

## Rotas da API

### `GET /api/heroes`

Lista todos os heróis.

### `POST /api/heroes`

Cria um novo herói.

Exemplo de corpo da requisição:

```json
{
  "slug": "nova-heroina",
  "color": "#123456",
  "image": "https://exemplo.com/imagem.jpg",
  "name": {
    "pt": "Nova Heroina",
    "en": "New Heroine"
  },
  "city": {
    "pt": "Cidade Luz",
    "en": "Light City"
  },
  "power": {
    "pt": "Controle de energia",
    "en": "Energy control"
  },
  "team": {
    "pt": "Liga Solar",
    "en": "Solar League"
  },
  "description": {
    "pt": "Descricao em portugues.",
    "en": "Description in English."
  },
  "catchphrase": {
    "pt": "Frase em portugues.",
    "en": "Catchphrase in English."
  }
}
```

### `GET /api/heroes/:id`

Busca um herói pelo id.

### `PUT /api/heroes/:id`

Atualiza um herói existente.

### `DELETE /api/heroes/:id`

Remove um herói pelo id.

## Arquivos mais importantes para estudo

- [app/page.js](/Users/thiagoferreira/Desktop/projetos/react-ingles/app/page.js)
- [app/page.module.css](/Users/thiagoferreira/Desktop/projetos/react-ingles/app/page.module.css)
- [lib/heroes.js](/Users/thiagoferreira/Desktop/projetos/react-ingles/lib/heroes.js)
- [lib/hero-validation.js](/Users/thiagoferreira/Desktop/projetos/react-ingles/lib/hero-validation.js)
- [app/api/heroes/route.js](/Users/thiagoferreira/Desktop/projetos/react-ingles/app/api/heroes/route.js)
- [app/api/heroes/[id]/route.js](/Users/thiagoferreira/Desktop/projetos/react-ingles/app/api/heroes/[id]/route.js)


## Licença

Este projeto pode ser usado como material de estudo e prática.
