// index.js
// where your node app starts

// init project
require('dotenv').config();
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// your first API endpoint...
app.get('/api/whoami', function (req, res) {
  const ipaddress = req.ip

  // 下面被 comment out 的两个写法, 第一个是GPT刚开始写给我的, 第二个是我问了GPT为什么要加上or及其后面的东西, GPT给出的所谓的fcc官方推荐的写法, 不过, 即使我提供的是这写内容之前的那个写法, fcc测试还是放过了
  // const ipaddress = req.ip || req.connection.remoteAddress;
  // const ipaddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  const language = req.headers['accept-language']
  const software = req.headers['user-agent']

  res.json({
    ipaddress: ipaddress,
    language: language,
    software: software
  });
});

// listen for requests :)
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
