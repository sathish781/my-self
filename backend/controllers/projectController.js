/**
 * Project Controller - Manages project likes and stats.
 */

const projectLikesStore = {
  'Smart Traffic Finder': 19,
  'Smart Book Finder & Exchange Platform': 24,
  'InfraSight AI': 31,
  'Online Hostel Booking System': 15
};

// @desc    Get likes count for all projects
// @route   GET /api/projects/likes
const getLikes = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: projectLikesStore
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch project likes.'
    });
  }
};

// @desc    Like a project
// @route   POST /api/projects/like
const toggleLike = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Project title is required.'
      });
    }

    if (!projectLikesStore[title]) {
      projectLikesStore[title] = 1;
    } else {
      projectLikesStore[title] += 1;
    }

    res.status(200).json({
      success: true,
      likes: projectLikesStore[title],
      title
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to record like.'
    });
  }
};

module.exports = {
  getLikes,
  toggleLike
};
