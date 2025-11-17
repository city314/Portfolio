const express = require('express');
const path = require('path');
const app = express();

// Serve toàn bộ file static từ thư mục gốc
app.use(express.static(path.join(__dirname, 'public')));

// Đảm bảo route bất kỳ trả về index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const port = process.env.PORT || 8081;
app.listen(port, () =>
  console.log(`Server listening on port ${port}`)
);