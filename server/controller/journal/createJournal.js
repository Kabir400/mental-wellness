const ApiResponse = require("../../utils/ApiResponse.js");
const ApiError = require("../../utils/ApiError.js");
const TryCatch = require("../../utils/TryCatch.js");
const journalModel = require("../../models/journal.model.js");

const createJournal = TryCatch(async (req, res, next) => {
  const { ambience, text } = req.body;

  if (!ambience || !text) {
    return next(new ApiError(400, "Ambience and text are required"));
  }

  const validAmbiences = ["forest", "mountain", "crowd", "rain", "fireplace", "ocean"];
  if (!validAmbiences.includes(ambience)) {
    return next(new ApiError(400, "Invalid ambience value"));
  }

  const userId = req.user._id;

  const journal = await journalModel.create({
    userId,
    ambience,
    text,
  });

  const apiresponse = new ApiResponse(201, "Journal created successfully", true, journal);

  return res.status(apiresponse.status).json(apiresponse);
});

module.exports = createJournal;
