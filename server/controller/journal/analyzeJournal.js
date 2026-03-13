const ApiResponse = require("../../utils/ApiResponse.js");
const ApiError = require("../../utils/ApiError.js");
const TryCatch = require("../../utils/TryCatch.js");
const journalModel = require("../../models/journal.model.js");
const analyzeTextWithGemini = require("../../utils/analyzeWithGemini.js");

const analyzeJournal = TryCatch(async (req, res, next) => {
  const { journalId } = req.body;
  const userId = req.user._id;

  if (!journalId) {
    return next(new ApiError(400, "Journal ID is required for analysis"));
  }

  let journal = await journalModel.findOne({ _id: journalId, userId });

  if (!journal) {
    return next(new ApiError(404, "Journal not found"));
  }

  // check if already analyzed
  if (
    journal.mentalState &&
    Object.keys(journal.mentalState).length > 0 &&
    journal.mentalState.emotion
  ) {
    const responseData = {
      emotion: journal.mentalState.emotion,
      keywords: journal.mentalState.keywords,
      summary: journal.mentalState.summary,
    };

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          "Analysis retrieved from database successfully",
          true,
          responseData,
        ),
      );
  }

  if (!journal.text) {
    return next(new ApiError(400, "Journal has no text to analyze"));
  }

  // calling gemini
  const analysisData = await analyzeTextWithGemini(journal.text);

  // update the db
  journal.mentalState = analysisData;
  await journal.save();

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        "New analysis generated successfully",
        true,
        analysisData,
      ),
    );
});

module.exports = analyzeJournal;
