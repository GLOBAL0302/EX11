import mongoose from "mongoose";
import { title } from "process";

const Schema = mongoose.Schema;

const itemSchema = new Schema({
  user: {
    type: mongoose.Types.ObjectId,
    ref: "user",
    require: [true, "User is required for item"],
  },
  title: {
    type: String,
    required: [true, "title is required"],
  },
  image: {
    type: String,
    required: [true, "image is required"],
  },
  description: {
    type: String,
    required: [true, "Description is required"],
  },
  price: {
    type: Number,
    required: [true, "price is required"],
    min: [1, "price should be more than 1"],
  },
  category: {
    type: String,
    required: [true, "category is required"],
  },
});

const Item = mongoose.model("item", itemSchema);
export default Item;
