# 🚀 TrampoLocal

Plataforma que conecta profissionais autônomos locais a clientes que precisam de serviços de qualidade. Foco em ODS 8 - Trabalho Decente e Crescimento Econômico.

## 📋 Sobre o Projeto

O TrampoLocal é um marketplace de serviços locais que digitaliza a rede do "boca a boca", dando visibilidade a trabalhadores autônomos e facilitando a contratação de serviços como:

- Encanadores
- Eletricistas
- Pintores
- Jardineiros
- Manicures
- E muito mais!

### 🎯 Objetivos

- ✅ Dar visibilidade a trabalhadores autônomos
- ✅ Facilitar geração de renda
- ✅ Conectar moradores a profissionais próximos
- ✅ Estimular economia local
- ✅ Formalizar e organizar o trabalho informal

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (estilização)
- **shadcn-ui** (componentes)
- **React Query** (gerenciamento de estado e cache)
- **React Router DOM** (roteamento)
- **Framer Motion** (animações)
- **Lucide React** (ícones)

### Backend
- **.NET 8** (Web API)
- **Entity Framework Core**
- **SQL Server**
- **Swagger** (documentação da API)

## 🏗️ Arquitetura

O projeto segue uma arquitetura cliente-servidor:

- **Frontend**: Aplicação React que consome a API REST
- **Backend**: API RESTful em .NET 8 com banco SQL Server
- **Comunicação**: Requisições HTTP via Axios

## 🔧 Como executar o projeto

### Pré-requisitos
- Node.js (versão 18+)
- npm ou yarn
- Backend do TrampoLocal rodando em `https://localhost:`

### Passos para executar

```bash
# 1. Clone o repositório
git clone https://github.com/karinabertolazzo/TrampoLocal.Front.git

# 2. Entre na pasta do projeto
cd TrampoLocal.Front

# 3. Instale as dependências
npm install

# 4. Execute o projeto
npm run dev