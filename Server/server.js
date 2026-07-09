import "dotenv/config";
import app from "./app.js";
import connectDB from "./configs/db.js";

const port = process.env.PORT || 8081;

await connectDB();

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
