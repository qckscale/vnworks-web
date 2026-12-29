# vnworks-web

Webbplats för VNWorks (vnworks.se). Next.js, TypeScript, SCSS Modules och Sanity.

```bash
npm install
cp env.example .env.local   # behövs bara för att kontaktformuläret ska kunna skicka
npm run dev
```

- Arbeten, kontaktuppgifter och vanliga frågor redigeras i Sanity på `/studio`.
- Övriga texter på startsidan ligger i `src/content/home.ts`.
- `npm run lint && npm run typecheck && npm run build` ska passera före push.
