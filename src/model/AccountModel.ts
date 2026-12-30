import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const accountSchema = new mongoose.Schema({
	owner: {
		type: mongoose.SchemaTypes.ObjectId,
		required: true,
		ref: "User",
	},
	id: {
		type: Number,
		required: true,
	},
});

const Account = mongoose.model("Account", accountSchema);

export default Account;
