// batch stills in one bundle (Linux cloud container: Playwright headless shell + SwiftShader GL). Copy to code/ and run from code/:
//   VIDEO=02_sliced_bread [REMOTION_LOOK=full] node stills_local.mjs <outDir> <frames comma>
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const dir = process.cwd(), [out, frames] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
import webpack from 'webpack';
const webpackOverride = (c) => {   // same as remotion.config.ts
  const v = process.env.VIDEO || '01_example', full = process.env.REMOTION_LOOK === 'full';
  const plugins = full ? [...(c.plugins ?? []), new webpack.NormalModuleReplacementPlugin(/(^|\/)chars\/(rig|charparts|faceLight)$/, (r) => { r.request = r.request.replace(/chars\/(rig|charparts|faceLight)$/, 'chars_full/$1'); })] : c.plugins;
  return {...c, plugins, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(dir, 'src/videos', v)}}};
};
const serveUrl = await bundle({entryPoint: path.join(dir, 'src/index.ts'), webpackOverride});
const opts = {browserExecutable: '/opt/pw-browsers/chromium_headless_shell', chromiumOptions: {gl: 'swangle'}, timeoutInMilliseconds: 600000};
const composition = await selectComposition({serveUrl, id: 'Preview', ...opts});
for (const f of frames.split(',').map(Number)) {
  const t = Date.now();
  await renderStill({composition, serveUrl, output: path.join(out, `f${String(f).padStart(4, '0')}.png`), frame: f, ...opts});
  console.log('frame', f, ((Date.now() - t) / 1000).toFixed(1) + 's');
}
