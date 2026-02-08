import express from 'express';
import { addEvent, listEvent, removeEvent } from '../controllers/eventController.js';
import multer from 'multer';
const eventRouter = express.Router();

//Image Storage Engine (Saving Image to uploads folder & rename it)

const storage = multer.diskStorage({
    destination: 'uploads',
    filename: (req, file, cb) => {
        return cb(null,`${Date.now()}${file.originalname}`);
    }
})

const upload = multer({ storage: storage})

eventRouter.get("/list",listEvent);
eventRouter.post("/add",upload.single('image'),addEvent);
eventRouter.post("/remove",removeEvent);

export default eventRouter;