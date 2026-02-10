const ImageKit = require('imagekit');
require('dotenv').config();

const imageKitInstance = new ImageKit({
  
  publicKey: process.env.publicKey,
  privateKey: process.env.privateKey,
  urlEndpoint: "https://ik.imagekit.io/sdrj00"
});

async function uploadMusic(file) {
  const response = await imageKitInstance.upload({
  file,
  fileName: "music.mp3"+Date.now(),
  folder: "complete-backend/spotify/musics"
  });
  return response;
}

module.exports = { uploadMusic };