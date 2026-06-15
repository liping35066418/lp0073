const express = require('express');
const path = require('path');
const app = express();
const PORT = 3803;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`前端服务已启动: http://localhost:${PORT}`);
  console.log(`家长端: http://localhost:${PORT}/parent.html`);
  console.log(`看护端: http://localhost:${PORT}/caretaker.html`);
  console.log(`看板: http://localhost:${PORT}/dashboard.html`);
});
