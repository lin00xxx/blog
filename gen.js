const path = require('path');
const fs = require('fs');
const Hexo = require('hexo');
const baseDir = __dirname;
const hexo = new Hexo(baseDir, { silent: true });

// static-apps 下是独立的静态整站（自带 index.html 与 hash 资源），
// 不能交给 Hexo 当页面渲染；生成后原样同步进 public 对应子路径。
function copyStaticApps() {
  const src = path.join(baseDir, 'static-apps');
  const dst = path.join(baseDir, 'public');
  if (!fs.existsSync(src)) return;
  fs.readdirSync(src).forEach((name) => {
    const s = path.join(src, name);
    const d = path.join(dst, name);
    if (fs.existsSync(d)) fs.rmSync(d, { recursive: true, force: true });
    fs.cpSync(s, d, { recursive: true });
  });
  console.log('STATIC APPS COPIED');
}

hexo.env.init = true;
hexo.init().then(() => {
  return hexo.call('generate', {});
}).then(() => {
  copyStaticApps();
  console.log('GENERATE OK');
  process.exit(0);
}).catch(e => { console.error(e); process.exit(1); });
