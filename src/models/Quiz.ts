import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const QuizQuestionSchema = new Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: (value: string[]) => value.length >= 2,
        message: "Each question must have at least 2 options",
      },
    },
    correctAnswer: {
      type: String,
      required: true,
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "easy",
    },
    topic: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: true }
);

const QuizSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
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
      index: true,
    },
    questions: {
      type: [QuizQuestionSchema],
      required: true,
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export type QuizDocument = InferSchemaType<typeof QuizSchema> & {
  _id: mongoose.Types.ObjectId;
};

const QuizModel =
  (mongoose.models.Quiz as Model<QuizDocument>) ||
  mongoose.model<QuizDocument>("Quiz", QuizSchema);

export default QuizModel;