import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiError } from "../../utils/apiError.js";
import { ApiResponse } from "../../utils/apiResponse.js";

// MOCK DATA and LOGIC
const getUserCreations = asyncHandler(async (req, res) => {
  const { status } = req.query;
  console.log(`Fetching creations with status: ${status}`);
  const mockCreations = [
    {
      id: "creation-xyz",
      status: "processing",
      resultImageUrl: null,
      sourceStyleUrl: "https://picsum.photos/seed/style1/150/150",
    },
    {
      id: "creation-abc",
      status: "done",
      resultImageUrl: "https://picsum.photos/seed/result1/400/400",
      sourceStyleUrl: "https://picsum.photos/seed/style2/150/150",
    },
  ];
  res
    .status(200)
    .json(new ApiResponse(200, mockCreations, "Creations fetched"));
});

const createNewRemix = asyncHandler(async (req, res) => {
  const { styleId } = req.body;
  if (!req.file) throw new ApiError(400, "Source image is required");

  console.log(`Remixing style ${styleId} with image ${req.file.originalname}`);
  // In a real app, you would create a record in the DB and start a background job
  const creationJob = {
    id: `creation-${Math.random().toString(36).substr(2, 9)}`,
    status: "processing",
    resultImageUrl: null,
    sourceStyleUrl: `https://picsum.photos/seed/${styleId}/150/150`,
  };

  res.status(202).json(new ApiResponse(202, creationJob, "Remix job started"));
});

const getCreationStatus = asyncHandler(async (req, res) => {
  const { creationId } = req.params;
  // In a real app, you'd poll the DB for the status
  // For this mock, we'll randomly decide if it's done
  const isDone = Math.random() > 0.5;
  const creationStatus = {
    id: creationId,
    status: isDone ? "done" : "processing",
    resultImageUrl: isDone
      ? "https://picsum.photos/seed/result-final/400/400"
      : null,
    sourceStyleUrl: "https://picsum.photos/seed/style1/150/150",
  };

  res
    .status(200)
    .json(new ApiResponse(200, creationStatus, "Creation status fetched"));
});

export { getUserCreations, createNewRemix, getCreationStatus };
