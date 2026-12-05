# Agenda de Contatos

Aplicativo móvel de agenda de contatos, desenvolvido como projeto final da disciplina de desenvolvimento web e mobile.

## Sobre o projeto

O projeto consiste em um aplicativo de agenda voltado a pessoas que desejam armazenar e consultar informações de contato de forma rápida e organizada. A proposta é oferecer uma alternativa simples e de fácil uso, permitindo cadastrar, editar, remover e buscar contatos, além de marcar favoritos para acesso prioritário.

Com ele, pretende-se consolidar conhecimentos de desenvolvimento web e mobile, em especial a criação de formulários com validação, navegação entre telas, manipulação de dados e construção de interfaces responsivas.

## Funcionalidades

- [x] Cadastrar contatos (nome, telefone e e-mail opcional)
- [x] Validar os dados do formulário
- [x] Editar e remover contatos, com confirmação antes de remover
- [x] Buscar por nome, telefone ou e-mail
- [x] Marcar contatos como favoritos e filtrar por favoritos
- [x] Salvar os dados localmente no dispositivo
- [ ] Foto do contato (usando a câmera, via Capacitor)
- [ ] Login funcional

## Tecnologias

- [React](https://react.dev/) e [TypeScript](https://www.typescriptlang.org/)
- [Ionic Framework](https://ionicframework.com/) para a interface
- [Capacitor](https://capacitorjs.com/) para execução em dispositivos móveis
- [Vite](https://vite.dev/) como ferramenta de build
- Visual Studio Code como ambiente de desenvolvimento

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) instalado.

```bash
# instalar as dependências
npm install

# iniciar o servidor de desenvolvimento
npm run dev
```

Depois, abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Estrutura

```
src/
├── components/
│   └── Menu.tsx            # menu lateral
├── data/
│   └── contactStorage.ts   # leitura e gravação dos contatos (localStorage)
├── pages/
│   ├── Contacts.tsx        # lista, busca, filtro e favoritos
│   ├── Contacts.css
│   └── ContactForm.tsx     # formulário de novo contato e edição
└── App.tsx                 # rotas da aplicação
```

## Autor

Seu nome — projeto final da disciplina de desenvolvimento web e mobile.
