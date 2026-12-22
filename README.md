# Daily Diet

Log meals, edit their details and calculate diet adherence.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

 Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes meals rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.

<!-- fluxo -->
## Fluxo da aplicação

Registre o almoço dentro da dieta. Depois, adicione um lanche fora dela. A proporção passa de 100% para 50% quando apenas uma das duas refeições atende à meta.

_Interface executada localmente com React Native Web. A captura não inclui recursos nativos, como notificações e alertas do sistema._

| Nova refeição | Almoço registrado | Lanche e percentual atualizado |
| --- | --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Nova refeição"> | <img src="docs/fluxo/2.png" width="310" alt="Almoço registrado"> | <img src="docs/fluxo/3.png" width="310" alt="Lanche e percentual atualizado"> |
<!-- /fluxo -->
