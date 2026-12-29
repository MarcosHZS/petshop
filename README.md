# PetShop Serviços

API de serviços de um pet shop, criada para a atividade final de Desenvolvimento Web da UEPB. O catálogo usa os campos `portePet` e `duracaoMinutos` para descrever cada serviço.

## Integrante

- José Marcos do Nascimento Santana — marcos.santana@aluno.uepb.edu.br

## Executar

Instale o Node.js 20 ou superior. Na pasta do projeto, execute:

```bash
npm ci
npm start
```

A API fica disponível em http://localhost:3000. A variável `PORT` permite escolher outra porta.
Abra o mesmo endereço no navegador para listar, cadastrar, editar e excluir serviços pela interface. (Lembrando que isso foi testado apenas no meu PC, localmente)

## Rotas de serviços

| Método | Rota | Resultado |
| --- | --- | --- |
| GET | /servicos | Lista os serviços (200) |
| GET | /servicos/:id | Consulta um serviço (200 / 404) |
| POST | /servicos | Cadastra um serviço com ID automático (201) |
| PUT | /servicos/:id | Atualiza um serviço (200 / 404) |
| DELETE | /servicos/:id | Exclui um serviço (204 / 404) |

Exemplo de corpo para cadastro ou edição

```json
{
  "nome": "Banho para cães",
  "preco": 45,
  "portePet": "pequeno",
  "duracaoMinutos": 40
}
```

## Rotas de usuários e login

| Método | Rota | Resultado |
| --- | --- | --- |
| POST | /usuarios | Cadastra um usuário (201), barrando e-mail duplicado (409) |
| POST | /login | Autentica por e-mail e senha (200), ou credenciais inválidas (401) |

Exemplo de corpo para cadastro de usuário

```json
{
  "nome": "Marcos Santana",
  "email": "marcos.santana@aluno.uepb.edu.br",
  "senha": "petshop123"
}
```

Exemplo de corpo para login

```json
{
  "email": "marcos.santana@aluno.uepb.edu.br",
  "senha": "petshop123"
}
```

Tanto o cadastro quanto o login respondem sem expor a senha do usuário.

## Middlewares

- `cors`, `express.json` e log global são usados em todas as rotas. O log mostra o nome do projeto, horário, método e rota.
- `verificarArquivo` lê o arquivo de serviços e retorna 500 se ele estiver ausente ou não puder ser lido.
- `validarId` retorna 400 para IDs inválidos.
- `validarServico` exige nome e preço positivo.
- `validarPorteEDuracao` é a regra de negócio do tema: exige porte pequeno, medio ou grande e duração inteira entre 15 e 240 minutos.
- `validarUsuario` exige nome, senha e e-mail contendo `@` no cadastro de usuários.
- `validarLogin` exige e-mail e senha no corpo da requisição de login.

Os dados ficam em `data/servicos.json`. O arquivo `data/usuarios.json` guarda os usuários (nome, e-mail e senha) com todos os integrantes do grupo.

## Postman

Importe `postman/PetShop.postman_collection.json` no Postman e inicie o servidor. Execute as requisições na ordem apresentada. A coleção usa a variável `baseUrl` com o valor inicial `http://localhost:3000`.

## Verificação dos serviços

As requisições abaixo foram executadas em uma cópia temporária dos dados.

| Requisição | HTTP recebido |
| --- | --- |
| GET /servicos | 200 |
| GET /servicos/1 | 200 |
| GET /servicos/999 (inexistente) | 404 |
| GET /servicos/abc (validarId) | 400 |
| POST /servicos | 201 |
| POST /servicos com porte inválido | 400 |
| PUT /servicos/1 | 200 |
| DELETE /servicos/2 | 204 |
| POST /usuarios | 201 |
| POST /usuarios com e-mail duplicado | 409 |
| POST /usuarios sem `@` no e-mail | 400 |
| POST /login | 200 |
| POST /login com senha incorreta | 401 |
| POST /login sem senha | 400 |

## Prints de testes

As imagens abaixo mostram renderizações das requisições e respostas do servidor. A descrição dos cenários está em [prints/README.md](prints/README.md).

### Log do terminal

![Log do terminal](prints/00-terminal-log.png)

### Listagem de serviços

![Listagem de serviços](prints/01-get-servicos-200.png)

### Consulta por ID

![Consulta por ID](prints/02-get-servico-id-200.png)

### Serviço inexistente

![Serviço inexistente](prints/03-get-servico-404.png)

### Validação de ID

![Validação de ID](prints/04-validarid-400.png)

### Cadastro de serviço

![Cadastro de serviço](prints/05-post-servico-201.png)

### Regra do tema

![Regra do tema](prints/06-tema-porte-400.png)

### Edição de serviço

![Edição de serviço](prints/07-put-servico-200.png)

### Exclusão de serviço

![Exclusão de serviço](prints/08-delete-servico-204.png)

### Cadastro de usuário

![Cadastro de usuário](prints/09-post-usuario-201.png)

### E-mail duplicado

![E-mail duplicado](prints/10-usuario-duplicado-409.png)

### Validação de usuário

![Validação de usuário](prints/11-validarusuario-400.png)

### Login válido

![Login válido](prints/12-login-200.png)

### Login inválido

![Login inválido](prints/13-login-401.png)

### Validação de login

![Validação de login](prints/14-validarlogin-400.png)

## Estado da atividade

Todos os 8 quesitos de rota do enunciado estão implementados: servidor com middlewares globais (cors, json e log com o nome do projeto), CRUD de `/servicos` com `verificarArquivo`, `validarId`, `validarServico` e a regra de negócio do tema `validarPorteEDuracao`, além de `POST /usuarios` (`validarUsuario`, 409 para e-mail duplicado) e `POST /login` (`validarLogin`, 401 para credenciais inválidas).

Os prints de teste (quesito 9) estão na pasta [`prints/`](prints/README.md), cobrindo sucessos (200/201) com os dados do integrante, bloqueios por middleware (400, incluindo o do tema), e-mail duplicado (409), login inválido (401) e o terminal com o log do nome do projeto.

Pendente apenas: publicar o repositório público no GitHub e enviar o link até 31/12/2026 (quesito 10).
