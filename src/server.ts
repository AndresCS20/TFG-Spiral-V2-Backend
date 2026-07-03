import app from "./app";
import dbConnect from "./config/mongo";
import { env } from "./config/env.config";
import { Error } from "mongoose";

dbConnect()
  .then(() => {
    console.log("Conexión exitosa a la base de datos");
    app.listen(env.PORT, () => {
      console.log(`Server is running on port ${env.PORT}`);
    });
  })
  .catch((error: Error) => {
    console.error(`Error de conexión a la base de datos: ${error}`);
  });
