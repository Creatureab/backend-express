import express from 'express';
import movieRoute from './routes/movieRoute.js';

const app = express();

app.use("/movies", movieRoute);

const PORT = 5001;

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});