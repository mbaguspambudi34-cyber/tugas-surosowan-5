import app from './app.js';

const PORT = process.env.PORT || 3000;

// Menjalankan server HTTP.
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
