import { Types } from "mongoose";
import Account, { IAccount } from "../model/AccountModel";
import User from "../model/UserModel";

export default class AccountController {
	public async registerAccount(owner: Types.ObjectId): Promise<boolean> {
		const user = await User.exists({ _id: owner }).lean();
		if (!user) {
			return false;
		}
		const lastAccount = await Account.find({ owner: owner })
			.lean()
			.sort("accountNum")
			.limit(1);
		let newAccNumber = 0;
		if (lastAccount.length === 1) {
			newAccNumber = lastAccount[0].accountNum + 1;
		}
		await Account.create({
			owner: user._id,
			accountNum: newAccNumber,
			balance: 0,
		});
		return true;
	}

	public async listUserAccounts(owner: Types.ObjectId): Promise<IAccount[]> {
		const user = await User.findById(owner).lean();
		if (!user) {
			return [];
		}
		const accounts = await Account.find({ owner: user._id }).lean();
		return accounts;
	}
}
