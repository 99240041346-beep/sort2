import fs from 'fs'; import path from 'path';
fs.rmSync('dist',{recursive:true,force:true}); fs.cpSync('public','dist',{recursive:true}); console.log('NOVA production build ready in dist/');
