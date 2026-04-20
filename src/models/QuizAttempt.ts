import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const QuizAnswerSchema = new Schema(
  {
    questionIndex: {
      type: Number,
      required: true,
    },
    selectedAnswer: {
      type: String,
      required: true,
      trim: true,
    },
    correctAnswer: {
      type: String,
      required: true,
      trim: true,
    },
    topic: {
      type: String,
      required: true,
      trim: true,
    },
    isCorrect: {
      type: Boolean,
      required: true,
    },
  },
  { _id: false }
);

const QuizAttemptSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    quizId: {
      type: Schema.Types.ObjectId,
      ref: "Quiz",
      required: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    score: {
      type: Number,
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    answers: {
      type: [QuizAnswerSchema],
      default: [],
    },
    weakTopics: {
      type: [String],
      default: [],
    },
    strongTopics: {
      type: [String],
      default: [],
    },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner",
    },
    summary: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export type QuizAttemptDocument = InferSchemaType<typeof QuizAttemptSchema> & {
  _id: mongoose.Types.ObjectId;
};

const QuizAttemptModel =
  (mongoose.models.QuizAttempt as Model<QuizAttemptDocument>) ||
  mongoose.model<QuizAttemptDocument>("QuizAttempt", QuizAttemptSchema);

export default QuizAttemptModel;