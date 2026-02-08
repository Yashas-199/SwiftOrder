import eventModel from "../models/eventModel.js";
import fs from 'fs'

// all event list
const listEvent = async (req, res) => {
    try {
        const events = await eventModel.find({})
        res.json({ success: true, data: events })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }

}

// add event
const addEvent = async (req, res) => {

    try {
        let image_filename = `${req.file.filename}`

        const event = new eventModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category:req.body.category,
            image: image_filename,
        })

        await event.save();
        res.json({ success: true, message: "Event Added" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

// delete event
const removeEvent = async (req, res) => {
    try {

        const event = await eventModel.findById(req.body.id);
        fs.unlink(`uploads/${event.image}`, () => { })

        await eventModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Event Removed" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }

}

export { listEvent, addEvent, removeEvent }