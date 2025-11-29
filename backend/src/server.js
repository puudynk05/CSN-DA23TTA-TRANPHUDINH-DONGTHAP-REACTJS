require('dotenv').config();
const connectDB = require('./config/db');
const app = require('./app');

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Đồng Tháp API đang chạy tại http://localhost:${PORT}`);
  });
};

startServer().catch((error) => {
  console.error('Không thể khởi chạy server', error);
  process.exit(1);
});
