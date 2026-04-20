import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const StudentProfileSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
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
      default: "English",
    },
    subjects: {
      type: [String],
      required: true,
      default: [],
    },
    dailyStudyMinutes: {
      type: Number,
      required: true,
      min: 15,
      max: 600,
    },
  },
  {
    timestamps: true,
  }
);

export type StudentProfileDocument = InferSchemaType<
  typeof StudentProfileSchema
> & {
  _id: mongoose.Types.ObjectId;
};

const StudentProfileModel =
  (mongoose.models.StudentProfile as Model<StudentProfileDocument>) ||
  mongoose.model<StudentProfileDocument>(
    "StudentProfile",
    StudentProfileSchema
  );

export default StudentProfileModel;