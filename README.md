# pandion-web

Web dashboard for [Pandion](https://github.com/pandion-io/pandion).

Separate repository on purpose: it is not a Cargo workspace member. At release
time the built `dist/` is embedded into `pandion-server`; during development it
runs against the local API through Vite's proxy.

## Development

```bash
npm install
npm run dev        # http://127.0.0.1:5173, proxies /api to http://127.0.0.1:8080
npm run typecheck
npm run build
```

## Rules

- Talk to the backend only through the documented REST contract.
- Use uPlot for charts; pass columnar arrays and destroy instances on unmount.
- No unbounded polling, no unbounded client-side caches.
- Keep the bundle small; the server embeds these assets.

## License

Dual-licensed under MIT or Apache-2.0, at your option.
