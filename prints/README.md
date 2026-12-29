# Prints de testes

Capturas das rotas executadas contra o servidor real (`npm start`, porta de teste 3200), cobrindo o quesito 9: sucessos (200/201) com os dados do integrante, bloqueios por middleware (400, incluindo o middleware do tema), e-mail duplicado (409), login inválido (401) e o terminal com o log do nome do projeto.

## Log do terminal (quesitos 1 e 9)

![Log do terminal](00-terminal-log.png)

## Serviços (quesitos 2 a 6)

| Cenário | Status | Print |
| --- | --- | --- |
| Listagem de serviços | 200 | `01-get-servicos-200.png` |
| Busca por ID existente | 200 | `02-get-servico-id-200.png` |
| Busca por ID inexistente | 404 | `03-get-servico-404.png` |
| `validarId` bloqueia ID não numérico | 400 | `04-validarid-400.png` |
| Cadastro de serviço | 201 | `05-post-servico-201.png` |
| Middleware do tema `validarPorteEDuracao` | 400 | `06-tema-porte-400.png` |
| Edição de serviço | 200 | `07-put-servico-200.png` |
| Exclusão de serviço | 204 | `08-delete-servico-204.png` |

## Usuários e login (quesitos 7 e 8)

| Cenário | Status | Print |
| --- | --- | --- |
| Cadastro do integrante | 201 | `09-post-usuario-201.png` |
| E-mail duplicado bloqueado | 409 | `10-usuario-duplicado-409.png` |
| `validarUsuario` (e-mail sem `@`) | 400 | `11-validarusuario-400.png` |
| Login do integrante (sem expor senha) | 200 | `12-login-200.png` |
| Login inválido (senha incorreta) | 401 | `13-login-401.png` |
| `validarLogin` (login sem senha) | 400 | `14-validarlogin-400.png` |

> As imagens são renderizações das requisições/respostas reais do servidor (feitas via cliente HTTP local), e não capturas da interface do Postman. A coleção `postman/PetShop.postman_collection.json` reproduz exatamente os mesmos cenários caso você prefira gerar os prints direto do Postman/Thunder Client.
