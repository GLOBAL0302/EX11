import path from 'path';

const rootPath = __dirname;

const config = {
  rootPath,
  mongoDB: 'mongodb://localhost/lalafo',
  publicPath: path.join(rootPath, 'public'),
};

export default config;
