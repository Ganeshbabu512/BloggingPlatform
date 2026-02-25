const Comment = require("../models/Comment");

// CREATE COMMENT
exports.createComment = async (req, res) => {
  try {
    const { content, postId, parentComment } = req.body;

    const comment = await Comment.create({
      content,
      post: postId,
      author: req.user.id,
      parentComment: parentComment || null
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET COMMENTS FOR A POST
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("author", "username email")
      .populate("parentComment");

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};