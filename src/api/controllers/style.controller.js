import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiError } from "../../utils/apiError.js";
import { ApiResponse } from "../../utils/apiResponse.js";
import { Style } from "../models/style.model.js";

// MOCK DATA and LOGIC
const getStyles = asyncHandler(async (req, res) => {
  const { filter, q } = req.query;
  console.log(`Filtering by: ${filter}, Searching for: ${q}`);
  const mockStyles = {
    styles: [
      {
        id: "style-1",
        imageUrl: "https://picsum.photos/seed/explore1/400/600",
        creator: {
          name: "User 1",
          username: "@user1",
          avatar: "https://picsum.photos/seed/user1/50/50",
        },
        likes: 1200,
        remixes: 345,
        isPublished: true,
      },
      {
        id: "style-2",
        imageUrl: "https://picsum.photos/seed/explore2/400/600",
        creator: {
          name: "User 2",
          username: "@user2",
          avatar: "https://picsum.photos/seed/user2/50/50",
        },
        likes: 950,
        remixes: 120,
        isPublished: true,
      },
    ],
  };
  res
    .status(200)
    .json(new ApiResponse(200, mockStyles, "Styles fetched successfully"));
});

const createNewStyle = asyncHandler(async (req, res) => {
  const { prompt } = req.body;
  // req.file would contain the image buffer if uploaded
  console.log(`Creating style with prompt: ${prompt}`);
  if (req.file) {
    console.log(`Source image received: ${req.file.originalname}`);
  }
  // In a real app, this would trigger an AI image generation job
  const newStyle = {
    id: "style-new",
    imageUrl: "https://picsum.photos/seed/newstyle/400/600",
    creator: {
      name: req.user.name,
      username: req.user.username,
      avatar: req.user.avatar,
    },
    likes: 0,
    remixes: 0,
    isPublished: false,
  };
  res
    .status(201)
    .json(new ApiResponse(201, newStyle, "Style creation initiated"));
});

const publishStyle = asyncHandler(async (req, res) => {
  const { styleId } = req.params;
  // Logic to find style by ID and set isPublished to true
  const publishedStyle = {
    id: styleId,
    imageUrl: "https://picsum.photos/seed/published/400/600",
    creator: {
      name: req.user.name,
      username: req.user.username,
      avatar: req.user.avatar,
    },
    likes: 1,
    remixes: 0,
    isPublished: true,
  };
  res.status(200).json(new ApiResponse(200, publishedStyle, "Style published"));
});

const saveStyle = asyncHandler(async (req, res) => {
  // Logic to add req.params.styleId to req.user.savedStyles
  res
    .status(200)
    .json(
      new ApiResponse(200, { success: true, isSaved: true }, "Style saved")
    );
});

const unsaveStyle = asyncHandler(async (req, res) => {
  // Logic to remove req.params.styleId from req.user.savedStyles
  res
    .status(200)
    .json(
      new ApiResponse(200, { success: true, isSaved: false }, "Style unsaved")
    );
});

const getSavedStyles = asyncHandler(async (req, res) => {
  const savedStyles = [
    {
      id: "style-saved-1",
      imageUrl: "https://picsum.photos/seed/saved1/400/600",
      creator: { name: "User X", username: "@userX", avatar: "..." },
      likes: 500,
      remixes: 50,
      isPublished: true,
    },
    {
      id: "style-saved-2",
      imageUrl: "https://picsum.photos/seed/saved2/400/600",
      creator: { name: "User Y", username: "@userY", avatar: "..." },
      likes: 800,
      remixes: 80,
      isPublished: true,
    },
  ];
  res
    .status(200)
    .json(new ApiResponse(200, savedStyles, "Saved styles fetched"));
});

const likeStyle = asyncHandler(async (req, res) => {
  const { styleId } = req.params;
  const userId = req.user._id;

  // Use $addToSet to add the user's ID to the likedBy array.
  // This operator prevents duplicate entries automatically.
  const style = await Style.findByIdAndUpdate(
    styleId,
    { $addToSet: { likedBy: userId } },
    { new: true } // Return the updated document
  );

  if (!style) {
    throw new ApiError(404, "Style not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, { success: true, likes: style.likes }, "Style liked")
    );
});

const unlikeStyle = asyncHandler(async (req, res) => {
  const { styleId } = req.params;
  const userId = req.user._id;

  // Use $pull to remove the user's ID from the likedBy array.
  const style = await Style.findByIdAndUpdate(
    styleId,
    { $pull: { likedBy: userId } },
    { new: true } // Return the updated document
  );

  if (!style) {
    throw new ApiError(404, "Style not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { success: true, likes: style.likes },
        "Style unliked"
      )
    );
});

export {
  getStyles,
  createNewStyle,
  publishStyle,
  saveStyle,
  unsaveStyle,
  getSavedStyles,
  likeStyle,
  unlikeStyle,
};
