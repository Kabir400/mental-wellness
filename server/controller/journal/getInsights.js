const ApiResponse = require("../../utils/ApiResponse.js");
const TryCatch = require("../../utils/TryCatch.js");
const journalModel = require("../../models/journal.model.js");

const getInsights = TryCatch(async (req, res, next) => {
  const userId = req.user._id;

  // Using MongoDB aggregation pipeline
  const aggregation = await journalModel.aggregate([
    { $match: { userId: userId } },
    {
      $facet: {
        totalStats: [{ $count: "totalEntries" }],
        emotionsStats: [
          { $match: { "mentalState.emotion": { $exists: true, $ne: null } } },
          { $group: { _id: "$mentalState.emotion", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 1 },
        ],
        ambienceStats: [
          { $match: { ambience: { $exists: true, $ne: null } } },
          { $group: { _id: "$ambience", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 1 },
        ],
        recentEntries: [
          { $sort: { createdAt: -1 } },
          {
            $match: {
              "mentalState.keywords": { $exists: true, $not: { $size: 0 } },
            },
          },
          { $limit: 10 },
          { $unwind: "$mentalState.keywords" },
          { $group: { _id: "$mentalState.keywords" } },
          { $limit: 3 },
        ],
      },
    },
  ]);

  const result = aggregation[0];
  const totalEntries =
    result.totalStats.length > 0 ? result.totalStats[0].totalEntries : 0;

  if (totalEntries === 0) {
    return res.status(200).json(
      new ApiResponse(200, "Insights retrieved successfully", true, {
        totalEntries: 0,
        topEmotion: null,
        mostUsedAmbience: null,
        recentKeywords: [],
      }),
    );
  }

  const topEmotion =
    result.emotionsStats.length > 0 ? result.emotionsStats[0]._id : null;
  const mostUsedAmbience =
    result.ambienceStats.length > 0 ? result.ambienceStats[0]._id : null;
  const recentKeywords = result.recentEntries.map((entry) => entry._id);

  const insightsData = {
    totalEntries,
    topEmotion,
    mostUsedAmbience,
    recentKeywords,
  };

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        "Insights retrieved successfully",
        true,
        insightsData,
      ),
    );
});

module.exports = getInsights;
