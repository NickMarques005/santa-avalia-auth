# Contribuindo com o Santa Avalia Auth

O Santa Avalia é mantido por uma equipe fechada e **não aceita contribuições externas** no momento.

O guia completo (branches, deploy, commits, padrões de código e segredos) é o mesmo para os três repositórios e fica no app principal: **[CONTRIBUTING.md do santa-avalia](https://github.com/NickMarques005/santa-avalia/blob/new-develop/CONTRIBUTING.md)**.

## Resumo para o auth

- **Branch de produção:** `main`. Cada push publica no Railway, então trabalhe num branch próprio.
- **Mudanças que dependem da API** (regras de acesso, sessão): suba a API **antes** do auth.
- **Antes de enviar:** `npm run lint` e `npm run build`, os dois passando.
- **Teste o login de ponta a ponta:** entrar, sair, SSO e a volta para o app principal.
- **Variáveis novas** entram no [`.env.example`](.env.example), com um comentário explicando o uso.
