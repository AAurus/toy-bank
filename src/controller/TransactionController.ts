import { Types } from "mongoose";
import Transaction, { ITransaction } from "../model/TransactionModel";
import Account from "../model/AccountModel";

export default class TransactionController {
	public async getTransactionsOnAccount(
		owner: Types.ObjectId,
	): Promise<ITransaction[]> {
		const account = await Account.findById(owner).lean();
		if (!account) {
			return [];
		}
		const transactions = await Transaction.find({
			$or: [{ from: owner }, { to: owner }],
		}).lean();
		return transactions;
	}

	public async newTransaction(
		to: Types.ObjectId,
		from: Types.ObjectId,
		amount: number,
		desc?: string,
	): Promise<boolean> {
		const toAccount = await Account.findById(to);
		if (!toAccount) {
			return false;
		}
		const fromAccount = await Account.findById(from);
		if (!fromAccount) {
			return false;
		}

		await Transaction.create({
			from: from,
			to: to,
			amount: amount,
			date: new Date(),
			desc: desc,
		});

		toAccount.balance += amount;
		fromAccount.balance -= amount;

		await toAccount.save();
		await fromAccount.save();

		return true;
	}
}
