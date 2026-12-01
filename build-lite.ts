import { gzipSync } from 'node:zlib';
const stub = new URL('./src/stub.ts', import.meta.url).pathname;
const drop = /\/(tesla|printer|network|coffee|dishwasher|vacuum)$/;
const result = await Bun.build({
  entrypoints: ['./src/index.ts'], minify: true, target: 'browser',
  plugins: [{ name: 'lite', setup(b) { b.onResolve({ filter: drop }, () => ({ path: stub })); } }],
});
if (!result.success) { console.error(result.logs); process.exit(1); }
const code = await result.outputs[0].text();
await Bun.write('dist/flatwhite-marius.js', code);
const gz = gzipSync(Buffer.from(code), { level: 9 }).toString('base64');
const loader = `const b=Uint8Array.from(atob("${gz}"),c=>c.charCodeAt(0));const s=new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"));new Response(s).text().then(t=>import(URL.createObjectURL(new Blob([t],{type:"text/javascript"}))));`;
await Bun.write('dist/flatwhite-marius.inline.js', loader);
console.log('plain', code.length, 'inline', loader.length);
