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

Registre o almoço com uma descrição, confira a data e mantenha a opção **Dentro da dieta**. Ao salvar, a refeição entra no histórico e o percentual é recalculado.

_Capturas da interface com React Native Web. Recursos nativos do dispositivo não foram exercitados._

| Formulário de refeição | Almoço registrado e percentual atualizado |
| --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Formulário de refeição"> | <img src="docs/fluxo/2.png" width="310" alt="Almoço registrado e percentual atualizado"> |
<!-- /fluxo -->
