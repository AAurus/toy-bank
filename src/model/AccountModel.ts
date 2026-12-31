import mongoose, { Model, Types } from "mongoose";

export interface IAccountDocument extends Document {
	owner: Types.ObjectId;
	accountNum: number;
	balance: number;
	name?: string;
}

export interface IAccount extends IAccountDocument {}

export interface IAccountModel extends Model<IAccount> {}

const accountSchema = new mongoose.Schema({
	owner: {
		type: Types.ObjectId,
		required: true,
		ref: "User",
	},
	accountNum: {
		type: Number,
		index: {
			unique: true,
		},
		required: true,
	},
	balance: {
		type: Number,
		required: true,
	},
	name: {
		type: String,
		required: false,
	},
});

const Account: IAccountModel = mongoose.model<IAccount, IAccountModel>(
	"Account",
	accountSchema,
);

export default Account;
