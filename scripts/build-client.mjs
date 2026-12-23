// 构建客户端 bundle：bun 打包 JSX（classic runtime，external react），
// 用 banner/footer 包成 window.__ModuleLoader__.load({id, factory(require){...}})。
import { build } from 'bun'
import { readFileSync, writeFileSync } from 'node:fs'

const ID = '@local/dsh-personal-workbench'
const out = await build({
  entrypoints: ['src/client/index.jsx'],
  format: 'cjs',
  external: ['react', 'react-dom'],
  minify: false,
  target: 'browser',
})

if (!out.success) {
  console.error(out.logs)
  process.exit(1)
}

const body = await out.outputs[0].text()
const banner = `window.__ModuleLoader__.load({id:${JSON.stringify(ID)},factory:(require)=>{const module={exports:{}};const exports=module.exports;\n`
const footer = `\nreturn module.exports}})`
writeFileSync('dist/client.js', banner + body + footer)
console.log('[build-client] wrote dist/client.js', (banner + body + footer).length, 'bytes')
