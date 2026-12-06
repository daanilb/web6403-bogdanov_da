const {createServer} = require('http-server');

const site = createServer({root: __dirname, cache: -1});
site.listen(3000, '127.0.0.1', () => {
  console.log('Сайт открыт по адресу http://127.0.0.1:3000/');
});
