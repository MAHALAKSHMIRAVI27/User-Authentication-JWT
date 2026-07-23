import LoginHistory from "../models/LoginHistory.js";


// ===============================
// Get Logged-in User Login History
// ===============================
export const getLoginHistory = async (req, res) => {
  try {

    const history = await LoginHistory.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: history.length,
      history
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


// ===============================
// Delete Login History
// ===============================
export const deleteLoginHistory = async (req, res) => {
  try {

    const history = await LoginHistory.findById(req.params.id);

    if (!history) {
      return res.status(404).json({
        success: false,
        message: "Login history not found"
      });
    }

    // Ensure the history belongs to the logged-in user
    if (history.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    await LoginHistory.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Login history deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};