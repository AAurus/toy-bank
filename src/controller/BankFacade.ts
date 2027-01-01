import AccountController from "./AccountController";
import TransactionController from "./TransactionController";
import UserController from "./UserController";

export default class BankFacade {
	public users: UserController = new UserController();
	public accounts: AccountController = new AccountController();
	public transactions: TransactionController = new TransactionController();
}
