import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
	date: {
		type: Date,
		required: true,
	},
	amount: {
		type: Number,
		required: true,
	},
	from: {
		type: mongoose.SchemaTypes.ObjectId,
		required: true,
		ref: "Account",
	},
	to: {
		type: mongoose.SchemaTypes.ObjectId,
		required: true,
		ref: "Account",
	},
	desc: {
		type: String,
		required: false,
	},
});

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction;
