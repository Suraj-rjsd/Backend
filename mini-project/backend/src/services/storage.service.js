const ImageKit = require('imagekit');
require('dotenv').config();

const imageKitInstance = new ImageKit({
  
  publicKey: process.env.publicKey,
  privateKey: process.env.privateKey,
  urlEndpoint: "https://ik.imagekit.io/sdrj00"
});

async function uploadImage(buffer) {
  const response = await imageKitInstance.upload({
    file: buffer.toString('base64'),
    fileName: `image.jpeg`
  });
  return response;
}
 
module.exports = uploadImage;
