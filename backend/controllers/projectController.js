/**
 * Project Controller - Manages project likes and stats safely.
 */

const projectLikesStore = Object.assign(Object.create(null), {
  'Smart Traffic Finder': 19,
  'Buddy AI': 24,
  'InfraSight AI': 31,
  'Hostel Booking System': 15
});

// @desc    Get likes count for all projects
// @route   GET /api/projects/likes
const getLikes = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      data: { ...projectLikesStore }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch project likes.'
    });
  }
};

// @desc    Like a project
// @route   POST /api/projects/like
const toggleLike = async (req, res) => {
  try {
    const rawTitle = req.body?.title;
    if (!rawTitle || typeof rawTitle !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Project title is required.'
      });
    }

    const title = rawTitle.trim();
    if (title.length < 2 || title.length > 120 || title === '__proto__' || title === 'constructor' || title === 'prototype') {
      return res.status(400).json({
        success: false,
        message: 'Invalid project title.'
      });
    }

    projectLikesStore[title] = (projectLikesStore[title] || 0) + 1;

    return res.status(200).json({
      success: true,
      likes: projectLikesStore[title],
      title
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to record like.'
    });
  }
};

module.exports = {
  getLikes,
  toggleLike
};
