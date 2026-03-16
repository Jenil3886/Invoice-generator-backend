import Settings from "../models/Settings.js";

export async function getSettings(req, res) {
  const settings = await Settings.findOne({ userId: req.user.id });
  res.json(settings || {});
}

export async function updateSettings(req, res) {
  const settings = await Settings.findOneAndUpdate(
    { userId: req.user.id },
    { ...req.body, userId: req.user.id },
    { new: true, upsert: true }
  );
  res.json(settings);
}
