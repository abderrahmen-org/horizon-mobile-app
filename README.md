# horizon-mobile-app

Horizon on Android and iPhone, built with React Native and Expo. Horizon is our university social network.

This is the starting point: the app runs and shows an empty first screen. We build the rest card by card on [our board](https://github.com/orgs/abderrahmen-org/projects/1).

## Run it

Install the Expo Go app on your phone, and connect the phone to the same Wi-Fi as your computer. Then:

```bash
npm install
npm test
npx expo start   # then scan the QR code with your phone
```

## The folders

Both apps use the same layers in `src/`:

| Layer | What goes there | For example |
|---|---|---|
| `app` | start-up, who is signed in, moving between pages | `App.jsx` |
| `pages` | one screen each | `feed`, `people`, `profile` |
| `widgets` | big blocks made of the layers below | `post-card` |
| `features` | one thing a person can do each | `like-post`, `search-users` |
| `entities` | what Horizon is about: its data, its API calls and small parts of the screen | `user`, `post` |
| `shared` | code that knows nothing about Horizon's people and posts | `api`, `ui`, `lib` |

Two rules keep this tidy. `src/fsd.test.js` checks them every time the tests run:

1. A layer imports only from the layers below it.
2. From outside, a folder such as `entities/user` is imported only through its `index.js`.

The requests are agreed in [API.md](https://github.com/abderrahmen-org/horizon-infra/blob/main/docs/API.md), and the look in [DESIGN.md](https://github.com/abderrahmen-org/horizon-infra/blob/main/docs/DESIGN.md).
