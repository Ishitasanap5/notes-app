import Note from "../models/Note.js";

export const createNote = async (req, res, next) => {
  try {
    const { title, content, imageUrl } = req.body;
    const note = await Note.create({ title, content, imageUrl, user: req.user._id });
    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
};

export const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ user: req.user._id });
    res.json(notes);
  } catch (error) {
    next(error);
  }
};

export const getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note || note.user.toString() !== req.user._id.toString())
      return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (error) {
    next(error);
  }
};

export const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note || note.user.toString() !== req.user._id.toString())
      return res.status(404).json({ message: "Note not found" });

    note.title = req.body.title || note.title;
    note.content = req.body.content || note.content;
    if (req.body.imageUrl) note.imageUrl = req.body.imageUrl;
    await note.save();
    res.json(note);
  } catch (error) {
    next(error);
  }
};

export const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note || note.user.toString() !== req.user._id.toString())
      return res.status(404).json({ message: "Note not found" });

    await note.remove();
    res.json({ message: "Note deleted" });
  } catch (error) {
    next(error);
  }
};
