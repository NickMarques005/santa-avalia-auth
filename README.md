# Santa Avalia Auth

> App de autenticação do Santa Avalia: login, cadastro, recuperação de senha e entrada com conta institucional (SSO).

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?logo=firebase&logoColor=black)
![Licença](https://img.shields.io/badge/licen%C3%A7a-propriet%C3%A1ria-lightgrey)

Este repositório faz parte do Santa Avalia, a plataforma de avaliação de eventos acadêmicos, junto com o [app principal](https://github.com/NickMarques005/santa-avalia) e a [API](https://github.com/NickMarques005/santa-avalia-api).

## Sumário

- [Contexto](#contexto)
- [Funcionalidades](#funcionalidades)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Uso](#uso)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Contribuição](#contribuição)
- [Licença](#licença)

## Contexto

O login do Santa Avalia fica num app separado, em `auth.santa-avalia.com.br`. Quem acessa o app principal sem sessão é levado para cá. Depois de entrar, a API grava a sessão num cookie compartilhado entre os domínios do Santa Avalia, e o usuário volta para a página onde estava.

Separar o login mantém as telas e as regras de acesso num lugar só e deixa o bundle do app principal mais leve.

## Funcionalidades

- **Entrar e criar conta** com e-mail e senha.
- **SSO** com Google e Microsoft, incluindo a conta institucional (tenant Microsoft da instituição).
- **Verificação de e-mail** e **recuperação de senha**.
- **Regras de acesso:** cadastro e login respeitam os domínios institucionais e as aprovações definidos pelo admin na API.
- **Retorno ao app principal** na página de origem, com a sessão já ativa.

## Pré-requisitos

- [Node.js](https://nodejs.org/) **22** ou superior e npm
- A [API](https://github.com/NickMarques005/santa-avalia-api) rodando localmente
- Um projeto no [Firebase](https://firebase.google.com/) com Authentication e os provedores Google e Microsoft ativos

## Instalação

```bash
git clone https://github.com/NickMarques005/santa-avalia-auth.git
cd santa-avalia-auth
npm install
cp .env.example .env
cp .env.example .env.development
```

| Arquivo | Conteúdo |
| --- | --- |
| `.env` | Firebase, `VITE_API_ROUTE` e o tenant Microsoft |
| `.env.development` | URLs locais da API e do app principal |
| `.env.production` | URLs de produção, usadas no `npm run build` |

Cada variável está explicada no [`.env.example`](.env.example). Hosts, certificados HTTPS e os outros dois repositórios estão no [guia do ambiente local completo](https://github.com/NickMarques005/santa-avalia/blob/new-develop/docs/instalacao.md).

## Uso

```bash
npm run dev
```

Abra **https://auth.santa-avalia-test.com:8443**. Depois de entrar, você é levado ao app principal (`https://app.santa-avalia-test.com`).

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento (HTTPS, porta 8443) |
| `npm run build` | Checagem de tipos + build de produção em `dist/` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | ESLint em todo o projeto |

O SSO abre em **popup** por padrão. O modo **redirect** (`VITE_SSO_MODE=redirect`) só funciona em produção com um proxy de `/__/auth/*` para o Firebase. Em produção, o `dist/` é servido pelo Caddy (veja o [`Caddyfile`](Caddyfile)).

## Estrutura de pastas

```text
src/
├── app/         # App raiz, rotas e provedores
├── features/
│   ├── auth/    # Telas (entrar, cadastro, verificação, senha, SSO), hooks e serviços do Firebase
│   ├── user/    # Dados do usuário logado
│   └── error/   # Páginas de erro
├── shared/      # Componentes, estilos e utilitários
└── resources/   # Assets
```

## Contribuição

O projeto é mantido por uma equipe fechada e **não aceita contribuições externas** no momento. O fluxo interno está no [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

© 2025–2026 Nicolas Marques. **Todos os direitos reservados.** O código está visível para consulta, mas usar, copiar, modificar ou redistribuir exige autorização por escrito. Veja [LICENSE](LICENSE).
