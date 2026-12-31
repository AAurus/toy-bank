import mongoose, { Document, Model } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUserDocument extends Document {
	username: string;
	token: string;
}

export interface IUser extends IUserDocument {
	comparePassword(enteredPass: string): boolean;
}

export interface IUserModel extends Model<IUser> {
	makeToken(password: string): string;
	hashToken(token: string): string;
}

export const userSchema = new mongoose.Schema({
	username: {
		type: String,
		index: {
			unique: true,
		},
		required: true,
	},
	token: {
		type: String,
		required: true,
	},
});

userSchema.pre("save", async function () {
	if (this.isModified(this.token)) {
		const salt = bcrypt.genSaltSync(10);
		this.token = bcrypt.hashSync(this.token, salt);
	}
});

userSchema.static("makeToken", function (password: string): string {
	// figure out whether to mash the password into the username or not
	return password;
});

userSchema.static("hashToken", function (token: string): string {
	const salt = bcrypt.genSaltSync(10);
	return bcrypt.hashSync(token, salt);
});

userSchema.method(
	"comparePassword",
	function (enteredPass: string): Promise<boolean> {
		return bcrypt.compare(
			this.schema.methods.makeToken(enteredPass),
			this.token,
		);
	},
);

const User: IUserModel = mongoose.model<IUser, IUserModel>("User", userSchema);

export default User;
