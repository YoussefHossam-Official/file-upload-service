import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
const app = express();
const uploadDir = path.join(process.cwd(),'uploads');
if(!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
const storage = multer.diskStorage({ destination: (req,file,cb)=>cb(null,uploadDir), filename: (req,file,cb)=>cb(null, Date.now()+'-'+file.originalname) });
const upload = multer({ storage });
app.post('/upload', upload.single('file'), (req,res)=>{
  const file = req.file;
  res.json({ filename: file.filename, path: `/uploads/${file.filename}` });
});
app.use('/uploads', express.static(uploadDir));
app.listen(process.env.PORT||5013, ()=>console.log('File Upload Service running'));
