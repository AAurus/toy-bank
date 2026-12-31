import { Types } from "mongoose";
import Transaction, { ITransaction } from "../model/TransactionModel";
import Account from "../model/AccountModel";

export default class TransactionController {
	public async getTransactionsOnAccount(
		owner: Types.ObjectId,
	): Promise<ITransaction[]> {
		const account = Account.findById(owner).lean();
		if (!account) {
			return [];
		}
		const transactionsOut = await Transaction.find({ from: owner }).lean();
		const transactionsIn = await Transaction.find({ to: owner }).lean();
		return transactionsOut.concat(transactionsIn);
	}
}
