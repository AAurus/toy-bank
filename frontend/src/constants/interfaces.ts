export interface Account {
	accountNum: number;
	balance: number;
	name?: string;
}

export interface Transaction {
	date: Date;
	from: number;
	to: number;
	amount: number;
	desc?: string;
}

export interface LoginCardProps {
	onLogin: () => void;
	onRegister: () => void;
}

export interface TransactionCardProps {
	transaction: Transaction;
	onSeeMore: (transaction: Transaction) => void;
}

export interface TransactionInfoDialogProps {
	transaction: Transaction;
	openDialog: boolean;
	onClose: (transaction: Transaction) => void;
}

export interface NewTransactionDialogProps {
	from: Account;
	openDialog: boolean;
	onClose: () => void;
	onSubmit: () => void;
}

export interface AccountCard {}
