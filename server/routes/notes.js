const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Note = require('../models/Note');
const auth = require('../middleware/auth');
const fallbackStore = require('../utils/fallbackStore');

router.get('/', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const notes = await Note.find({ user: req.user._id }).sort({ updatedAt: -1 });
        return res.json({ notes });
      } catch (e) {}
    }
    const notes = fallbackStore.getNotesByUser(req.user._id || req.user.id);
    res.json({ notes });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const { title, content, subject, tags } = req.body;
    if (!title || !content) return res.status(400).json({ message: 'Sarlavha va matn kiriting' });

    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const note = new Note({ user: req.user._id, title, content, subject: subject || 'Umumiy', tags: tags || [] });
        await note.save();
        return res.status(201).json({ note });
      } catch (e) {}
    }
    const note = fallbackStore.createNote(req.user._id || req.user.id, { title, content, subject, tags });
    res.status(201).json({ note });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const note = await Note.findOneAndUpdate(
          { _id: req.params.id, user: req.user._id },
          { ...req.body, updatedAt: new Date() },
          { new: true }
        );
        if (note) return res.json({ note });
      } catch (e) {}
    }
    const note = fallbackStore.updateNote(req.params.id, req.user._id || req.user.id, req.body);
    if (!note) return res.status(404).json({ message: 'Eslatma topilmadi' });
    res.json({ note });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        await Note.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        return res.json({ message: "O'chirildi" });
      } catch (e) {}
    }
    fallbackStore.deleteNote(req.params.id, req.user._id || req.user.id);
    res.json({ message: "O'chirildi" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
