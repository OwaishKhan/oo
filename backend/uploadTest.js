import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_SECRET_KEY,
});

const filePath = "/var/folders/gj/7th2_z113jggznmrl1cyc1280000gn/T/doc1.png"; // use the exact path printed in your log

console.log("File exists:", fs.existsSync(filePath));

try {
  const result = await cloudinary.uploader.upload(filePath);
  console.log("SUCCESS");
  console.log(result);
} catch (err) {
  console.log("FULL ERROR:");
  console.dir(err, { depth: null });

  if (err.response) {
    console.log("Response body:");
    console.dir(err.response, { depth: null });
  }
}