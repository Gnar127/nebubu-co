// The published site is plain static HTML. Rebuild only after changing the 3D source.
const path=require('node:path'), fs=require('node:fs')
const root=path.resolve(__dirname,'../..')
const libs=['scripts/hub/node_modules','games/star-isles/node_modules','.verification/isles/node_modules'].map(p=>path.resolve(root,p))
const esbuild=require(require.resolve('esbuild',{paths:libs}))
esbuild.buildSync({
  absWorkingDir:root,entryPoints:['scripts/hub/stage.js'],outfile:'hub/stage.js',
  target:'es2020',bundle:true,minify:true,format:'iife',nodePaths:libs,legalComments:'inline',
  banner:{js:'/*! Three.js | MIT | see assets/hub/THREE-LICENSE.txt */'}
})
console.log('3D bundle',fs.statSync(path.join(root,'hub/stage.js')).size)
