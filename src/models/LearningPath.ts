import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const DailyPlanSchema = new Schema(
  {
    day: {
      type: Number,
      required: true,
      min: 1,
    },
    topic: {
      type: String,
      required: true,
      trim: true,
    },
    goal: {
      type: String,
      required: true,
      trim: true,
    },
    estimatedMinutes: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
    },
  },
  { _id: false }
);

const LearningPathSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    classLevel: {
      type: String,
      required: true,
      trim: true,
    },
    preferredLanguage: {
      type: String,
      required: true,
      trim: true,
    },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      required: true,
    },
    weakTopics: {
      type: [String],
      default: [],
    },
    strongTopics: {
      type: [String],
      default: [],
    },
    recommendedTopics: {
      type: [String],
      default: [],
    },
    dailyPlan: {
      type: [DailyPlanSchema],
      default: [],
    },
    studyTips: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export type LearningPathDocument = InferSchemaType<
  typeof LearningPathSchema
> & {
  _id: mongoose.Types.ObjectId;
};

const LearningPathModel =
  (mongoose.models.LearningPath as Model<LearningPathDocument>) ||
  mongoose.model<LearningPathDocument>("LearningPath", LearningPathSchema);

export default LearningPathModel;