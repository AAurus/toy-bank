import User from "../model/UserModel";

export default class UserController {
	public async registerUser(
		username: string,
		password: string,
	): Promise<boolean> {
		const userExists = await User.findOne({ username });
		if (!userExists) {
			await User.create({
				username: username,
				token: User.schema.methods.makeToken(password),
			});
			return true;
		}
		return false;
	}

	public async authenticateUser(username: string, password: string) {
		const user = await User.findOne({ username });
		if (user && user.comparePassword(password)) {
			return true;
		} else {
			return false;
		}
	}
}
