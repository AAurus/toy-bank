import mongoose, { Model, Document, Types } from "mongoose";

export interface ITransactionDocument extends Document {
	date: Date;
	amount: number;
	from: Types.ObjectId;
	to: Types.ObjectId;
	desc: string;
}

export interface ITransaction extends ITransactionDocument {}

export interface ITransactionModel extends Model<ITransaction> {}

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

const Transaction: ITransactionModel = mongoose.model<
	ITransaction,
	ITransactionModel
>("Transaction", transactionSchema);

export default Transaction;
