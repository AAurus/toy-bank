export interface Account {
	ac_id: Number;
	ac_name: string;
}

export interface Transaction {
	ts_date: Date;
	ts_from_acc: Account;
	ts_to_acc: Account;
	ts_amount: Number;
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
	openDialog: boolean;
	onClose: () => void;
	onSubmit: () => void;
}
