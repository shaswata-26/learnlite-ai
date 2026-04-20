import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const ProgressSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    roadmapId: {
      type: Schema.Types.ObjectId,
      ref: "LearningPath",
      required: true,
      index: true,
    },
    totalDays: {
      type: Number,
      required: true,
      default: 7,
    },
    completedDays: {
      type: Number,
      required: true,
      default: 0,
    },
    pendingDays: {
      type: Number,
      required: true,
      default: 7,
    },
    completionPercentage: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export type ProgressDocument = InferSchemaType<typeof ProgressSchema> & {
  _id: mongoose.Types.ObjectId;
};

const ProgressModel =
  (mongoose.models.Progress as Model<ProgressDocument>) ||
  mongoose.model<ProgressDocument>("Progress", ProgressSchema);

export default ProgressModel;