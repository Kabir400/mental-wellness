const ApiResponse = require("../../utils/ApiResponse.js");
const ApiError = require("../../utils/ApiError.js");
const TryCatch = require("../../utils/TryCatch.js");
const journalModel = require("../../models/journal.model.js");

const getJournalById = TryCatch(async (req, res, next) => {
  const userId = req.user._id;
  const journalId = req.params.id;

  if (!journalId) {
    return next(new ApiError(400, "Journal ID is required"));
  }

  const journal = await journalModel.findOne({ _id: journalId, userId });

  if (!journal) {
    return next(
      new ApiError(
        404,
        "Journal not found or you do not have permission to view it",
      ),
    );
  }

  const apiresponse = new ApiResponse(
    200,
    "Journal fetched successfully",
    true,
    journal,
  );

  return res.status(apiresponse.status).json(apiresponse);
});

module.exports = getJournalById;
