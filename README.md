# Template de Pre-Campanha Eleitoral (React + Vite)

Template completo para captacao, engajamento e mobilizacao de apoiadores, com estrutura multi-pagina, formulario validado, LGPD e placeholders para tracking.

## Tecnologias

- React + Vite
- CSS organizado e responsivo (mobile-first)
- Componentizacao por secao e por pagina
- Integracao de formulario com fetch (Google Forms ou JSON API)

## Estrutura entregue

- Landing principal com hero, CTA, contador social e compartilhamento no WhatsApp
- Secao de captacao com formulario completo
- Landing tematica reutilizavel para abaixo-assinado, campanhas especificas e eventos
- Pagina Quem sou (biografia, historia pessoal e causas)
- Pagina de causas/propostas com cards por tema
- Pagina de eventos com lista e CTA de inscricao
- Prova social com indicadores, depoimentos e fotos
- Modal de politica de privacidade (LGPD)
- Placeholders de Google Analytics e Meta Pixel

## Como rodar

1. Instale dependencias:

npm install

2. Rode em desenvolvimento:

npm run dev

3. Gere build de producao:

npm run build

4. Visualize a build:

npm run preview

## Como configurar o projeto

Todo o template foi centralizado em src/config/landingConfig.js.

Ajuste os blocos abaixo para personalizar e reaproveitar:

- metadata:
  - nome do candidato
  - numero
  - cidade e estado
  - slogan
- assets:
  - logo
  - imagens de fundo, hero, conteudo e prova social
- theme:
  - cores principais e auxiliares
- navigation:
  - menu e rotas
- tracking:
  - measurementId (GA4) e pixelId (Meta)
- share:
  - texto para compartilhar no WhatsApp
- socialProof:
  - contador, indicadores, depoimentos e fotos
- home:
  - textos do hero e secao principal
- aboutPage:
  - biografia, historia e causas defendidas
- proposalsPage:
  - temas e descricoes das propostas
- eventsPage:
  - lista de eventos e CTA
- thematicLandings:
  - estruturas de campanhas tematicas reutilizaveis
- forms:
  - texto LGPD
  - mensagem de confirmacao
  - interesses opcionais
  - integracao de API (provider, endpoint e mapeamentos)
- privacyPolicy:
  - texto de privacidade
- footer:
  - texto e links de rodape

## Integracao de formularios

Arquivo principal: src/utils/formSubmission.js

Providers suportados:

- google-forms
  - envia via FormData com os fieldIds configurados em forms.api.googleForms.fieldIds
- json-api
  - envia via JSON para forms.api.endpoint
  - mapeia campos via forms.api.jsonApi.fieldMap

Campos da captacao completa:

- Nome
- Data de nascimento
- WhatsApp
- Email
- UF
- Cidade
- Bairro
- Interesses (opcional)
- Temas prioritarios (opcional)
- Consentimento LGPD

Campos da captacao simplificada (landing tematica):

- Nome
- WhatsApp
- Email
- Consentimento LGPD

## Tracking (placeholders)

Arquivo: src/utils/analytics.js

- initializeTracking: inicializa placeholders de GA e Meta Pixel
- trackPageView: chamado a cada troca de rota
- trackLead: chamado no envio de formulario com sucesso

Para ativar em producao, substitua os placeholders pelo snippet oficial de cada plataforma mantendo as mesmas funcoes.

## Observacoes de arquitetura

- Layout global com header, footer e modal LGPD no App
- Paginas separadas em src/pages
- Secoes reutilizaveis em src/components
- Configuracao central para facilitar reaproveitamento por campanha
- Validacoes de formulario separadas da integracao de envio
