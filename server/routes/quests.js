const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const auth = require('../middleware/auth');
const Quest = require('../models/Quest');
const User = require('../models/User');

function getDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getWeekKey(date = new Date()) {
  const start = new Date(date);
  const day = start.getDay() || 7;
  start.setDate(start.getDate() - day + 1);
  return getDateKey(start);
}

const defaultWeeklyQuests = [
  { _id: 'q1', id: 'q1', title: '1 ta darsni o\'rganing', description: 'Istalgan kurs darsini ochib bilimlaringizni oshiring.', rewardXP: 30, icon: '📚', category: 'Dars', actionPage: 'courses', isCompleted: false },
  { _id: 'q2', id: 'q2', title: 'Til bo‘yicha test ishlang', description: 'Nemis yoki ingliz tili mavzusidan AI test yeching.', rewardXP: 50, icon: '🗣️', category: 'Til', actionPage: 'aiquiz', isCompleted: false },
  { _id: 'q3', id: 'q3', title: 'AI til ustozidan so‘rang', description: 'Nemis yoki ingliz tili bo‘yicha savol bering.', rewardXP: 25, icon: '🧠', category: 'Til', actionPage: 'chat', isCompleted: false },
  { _id: 'q4', id: 'q4', title: '1v1 bilimlar jangida qatnashing', description: '1v1 arenasida boshqa o\'quvchi yoki bot bilan bellashing.', rewardXP: 40, icon: '⚔️', category: 'Arena', actionPage: 'battle', isCompleted: false }
];

async function ensureWeeklyQuests(dateKey) {
  if (mongoose.connection.readyState !== 1) return;
  try {
    const existingCount = await Quest.countDocuments({ dateKey });
    if (existingCount > 0) {
      await Quest.updateMany(
        { dateKey, $or: [{ 'requirement.type': 'math' }, { title: /Matematika/i }] },
        {
          $set: {
            title: 'Til bo‘yicha test ishlang',
            description: 'Nemis yoki ingliz tili mavzusidan AI test yeching.',
            'requirement.type': 'test',
            'requirement.count': 1
          }
        }
      );
      return;
    }

    await Quest.insertMany([
      {
        title: '1 ta darsni o\'rganing',
        description: 'Istalgan kurs darsini ochib bilimlaringizni oshiring.',
        rewardXP: 30,
        icon: '📚',
        category: 'Dars',
        actionPage: 'courses',
        requirement: { type: 'course', count: 1 },
        dateKey
      },
      {
        title: 'Til bo‘yicha test ishlang',
        description: 'Nemis yoki ingliz tili mavzusidan AI test yeching.',
        rewardXP: 50,
        icon: '🗣️',
        category: 'Til',
        actionPage: 'aiquiz',
        requirement: { type: 'test', count: 1 },
        dateKey
      },
      {
        title: 'AI yordamchidan savol so\'rang',
        description: 'Nemis yoki ingliz tili bo‘yicha AI ustozdan savol so‘rang.',
        rewardXP: 25,
        icon: '🧠',
        category: 'AI',
        actionPage: 'chat',
        requirement: { type: 'ai', count: 1 },
        dateKey
      },
      {
        title: '1v1 bilimlar jangida qatnashing',
        description: '1v1 arenasida boshqa o\'quvchi yoki bot bilan bellashing.',
        rewardXP: 40,
        icon: '⚔️',
        category: 'Arena',
        actionPage: 'battle',
        requirement: { type: 'battle', count: 1 },
        dateKey
      }
    ], { ordered: false }).catch(() => {});
  } catch (e) {}
}

router.get('/', auth, async (req, res) => {
  try {
    const dateKey = getWeekKey();

    if (mongoose.connection.readyState === 1) {
      try {
        await ensureWeeklyQuests(dateKey);
        const [quests, user] = await Promise.all([
          Quest.find({ dateKey, isActive: true }).sort({ createdAt: 1 }).lean(),
          User.findById(req.user._id).select('completedQuests')
        ]);

        if (quests && quests.length) {
          const completedToday = new Set(
            (user?.completedQuests || [])
              .filter((item) => item.dateKey === dateKey)
              .map((item) => String(item.questId))
          );

          return res.json(
            quests.map((quest) => ({
              ...quest,
              isCompleted: completedToday.has(String(quest._id))
            }))
          );
        }
      } catch (e) {}
    }

    // Fallback
    res.json(defaultWeeklyQuests);
  } catch (err) {
    res.json(defaultWeeklyQuests);
  }
});

router.post('/complete/:id', auth, async (req, res) => {
  try {
    const dateKey = getWeekKey();
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const [quest, user] = await Promise.all([
          Quest.findById(req.params.id),
          User.findById(req.user._id)
        ]);

        if (quest && quest.isActive && user) {
          const alreadyDone = (user.completedQuests || []).some(
            (item) => String(item.questId) === String(quest._id) && item.dateKey === dateKey
          );

          if (alreadyDone) {
            return res.status(400).json({ message: 'Bu missiya allaqachon bajarilgan.' });
          }

          user.completedQuests.push({ questId: quest._id, dateKey, completedAt: new Date() });
          user.xp += quest.rewardXP;
          user.xpHistory.push({ amount: quest.rewardXP, source: 'quest', label: quest.title });
          await user.save();

          return res.json({
            message: `Missiya bajarildi! +${quest.rewardXP} XP`,
            currentXP: user.xp
          });
        }
      } catch (e) {}
    }

    res.json({
      message: 'Missiya bajarildi! +25 XP',
      currentXP: (req.user.xp || 0) + 25
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
