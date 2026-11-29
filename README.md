# Lib-Seek

Lib-Seek é um sistema de gerenciamento de biblioteca, capaz de lidar com cadastro de livros, usuários, empréstimos, devoluções e multas por atraso. Este é um projeto de estudo com foco em práticas de desenvolvimento com API REST, ORM, banco de dados relacional e aplicação web.

## Colaboradores

- **Victor**: https://github.com/victorcampesi
- **Lucas**: https://github.com/Lucas-Fsi

## Tecnologias

- **Back-end:** C#, ASP.NET Core (.NET 10), Entity Framework Core, Swagger
- **Front-end:** Angular 22, TypeScript, SCSS
- **Banco de dados:** PostgreSQL 17
- **Infraestrutura:** Docker e Docker Compose

## Funcionalidades

### 📚 Gestão de Acervo

- Cadastro de livros com título, autor, ISBN, ano de publicação e quantidade em estoque
- Listagem completa e busca por título
- Edição e remoção de títulos

### 👥 Gestão de Usuários

- Cadastro de novos usuários
- Atualização de dados e exclusão de perfis
- Ativação e desativação de contas

### 🔄 Controle de Empréstimos

- Registro de empréstimos vinculando livro e usuário
- Registro de devoluções com retorno automático ao estoque
- Rastreamento de datas, prazos e renovação de devolução

### 💸 Gestão de Multas

- Registro de multas por atraso
- Consulta de pendências por usuário
- Registro de quitação e cancelamento

## Estrutura de Arquivos

```text
lib-seek/
├── .env.example                    # Modelo de variáveis de ambiente para o Docker
├── docker-compose.yml              # Serviço PostgreSQL 17 (porta 5433)
├── Lib-Seek.slnx                   # Solution .NET
├── README.md
├── src/
│   └── Lib-SeekApi/                # API ASP.NET Core
│       ├── Controllers/
│       │   ├── EmprestimosController.cs
│       │   ├── LivrosController.cs
│       │   ├── MultasController.cs
│       │   └── UsuariosController.cs
│       ├── Data/
│       │   └── AppDbContext.cs
│       ├── Enums/
│       │   └── StatusMulta.cs
│       ├── Migrations/
│       ├── Models/
│       │   ├── Emprestimo.cs
│       │   ├── Livro.cs
│       │   ├── Multa.cs
│       │   └── Usuario.cs
│       ├── Properties/
│       │   └── launchSettings.json
│       ├── appsettings.json
│       ├── Lib-SeekApi.csproj
│       └── Program.cs
└── lib-seek-front/                 # Aplicação Front-end (Angular)
    ├── public/
    ├── src/
    │   ├── app/
    │   │   ├── models/
    │   │   ├── services/
    │   │   ├── app.config.ts
    │   │   ├── app.routes.ts
    │   │   └── app.ts
    │   └── environments/
    │       ├── environment.development.ts
    │       └── environment.ts
    ├── angular.json
    └── package.json
```

## Como rodar

### Pré-requisitos

- [.NET SDK 10](https://dotnet.microsoft.com/download)
- [Docker](https://www.docker.com/) e Docker Compose
- [Node.js](https://nodejs.org/) e npm
- CLI do EF Core:
  ```bash
  dotnet tool install --global dotnet-ef
  ```

### 1. Clonar o repositório

```bash
git clone https://github.com/Lucas-Fsi/lib-seek.git
cd lib-seek
```

### 2. Subir o banco de dados

1. Crie o arquivo `.env` na raiz a partir do `.env.example`:
   ```env
   POSTGRES_USER=seu_usuario
   POSTGRES_PASSWORD=sua_senha
   POSTGRES_DB=libseek
   ```
2. Suba o container do PostgreSQL (exposto na porta `5433`):
   ```bash
   docker compose up -d
   ```

### 3. Configurar e executar a API

1. Em `src/Lib-SeekApi`, crie o arquivo `appsettings.Development.json` com as mesmas credenciais definidas no `.env`:
   ```json
   {
     "Logging": {
       "LogLevel": {
         "Default": "Information",
         "Microsoft.AspNetCore": "Warning"
       }
     },
     "ConnectionStrings": {
       "DefaultConnection": "Host=localhost;Port=5433;Database=libseek;Username=seu_usuario;Password=sua_senha"
     }
   }
   ```
2. Aplique as migrations e inicie a API:
   ```bash
   cd src/Lib-SeekApi
   dotnet ef database update
   dotnet run
   ```
3. Acesse `http://localhost:5247/` no navegador para abrir o **Swagger UI** (ou use `dotnet run --launch-profile https` para habilitar também `https://localhost:7074/`).

### 4. Executar o Front-end

Em outro terminal, a partir da raiz do repositório:

```bash
cd lib-seek-front
npm install
npm start
```

Acesse `http://localhost:4200/` no navegador.
