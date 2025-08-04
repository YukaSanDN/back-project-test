const express = require('express');
    const app = express();
    const morgan = require('morgan');
    const port = 3000;

    app.use(morgan('dev'));

    
    app.use((req, res, next) => {
      console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
      next(); // Передаем управление следующему middleware
    });


    app.get('/', (req, res) => {
      res.send(JSON.stringify({
        'user': '/user',
        'products':'/products'
      }));
    });

    app.get('/user', (req, res) => {
      res.send({
        '123456': {
          'name': 'Олег',
          'age': 23,
        },
        '18965456': {
          'name': 'Настя',
          'age': 19,
        }
      });
    });

    app.listen(port, () => {
      console.log(`Сервер запущен на порту ${port}`);
    });