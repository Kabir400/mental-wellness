const ApiResponse = require("../../utils/ApiResponse.js");
const TryCatch = require("../../utils/TryCatch.js");
const journalModel = require("../../models/journal.model.js");

const getJournals = TryCatch(async (req, res, next) => {
  const userId = req.user._id;

  const journals = await journalModel.find({ userId }).sort({ createdAt: -1 });

  const apiresponse = new ApiResponse(
    200,
    "Journals fetched successfully",
    true,
    journals,
  );

  return res.status(apiresponse.status).json(apiresponse);
});

module.exports = getJournals;
