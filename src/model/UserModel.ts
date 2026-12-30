import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
	username: {
		type: String,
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

userSchema.methods.makeToken = function (password: String) {
	// figure out whether to mash the password into the username or not
	return password;
};

userSchema.methods.comparePassword = async function (enteredPass: String) {
	return bcrypt.compare(this.makeToken(enteredPass), this.token);
};

const User = mongoose.model("User", userSchema);

export default User;
